import { beforeEach, describe, expect, it, vi } from "vitest";

import { calculateBudgetProgress } from "src/features/transactions/core/domain/helpers/budget-progress.helper";

const storage = vi.hoisted(() => new Map<string, string>());

vi.mock("@capacitor/preferences", () => ({
    Preferences: {
        get: async ({ key }: { key: string }): Promise<{ value: string | null }> => ({ value: storage.get(key) ?? null }),
        set: async ({ key, value }: { key: string; value: string }): Promise<void> => {
            storage.set(key, value);
        },
        remove: async ({ key }: { key: string }): Promise<void> => {
            storage.delete(key);
        },
    },
}));

const {
    ExecuteDeleteBudgetUseCase,
    ExecuteDeleteCategoryLimitUseCase,
    ExecuteGetBudgetUseCase,
    ExecuteGetCategoriesUseCase,
    ExecuteGetTransactionsUseCase,
    ExecuteReorderCategoriesUseCase,
    ExecuteSaveBudgetUseCase,
    ExecuteSaveCategoryLimitUseCase,
    ExecuteUpdateCategoryUseCase,
} = await import("src/features/transactions/core/di/transaction.dependency");
const { ExecuteCreateTransactionUseCase, ExecuteUpdateTransactionUseCase } =
    await import("src/features/transactions/core/di/register-transaction.dependency");
const { ExecuteCreateAccountUseCase } = await import("src/features/accounts/core/di/account.dependency");

const NO_FUNDS = "No tienes suficiente dinero";

describe("calculateBudgetProgress", () => {
    it.each([
        [0, 60, { percentage: 0, status: "normal", remaining: 60, excess: 0 }],
        [79.99, 100, { percentage: 79, status: "normal", remaining: 20.01, excess: 0 }],
        [80, 100, { percentage: 80, status: "near", remaining: 20, excess: 0 }],
        [99.6, 100, { percentage: 99, status: "near", remaining: 0.4, excess: 0 }],
        [100, 100, { percentage: 100, status: "near", remaining: 0, excess: 0 }],
        [100.01, 100, { percentage: 101, status: "exceeded", remaining: 0, excess: 0.01 }],
        [72, 60, { percentage: 120, status: "exceeded", remaining: 0, excess: 12 }],
        [0.1 + 0.2, 0.3, { percentage: 100, status: "near", remaining: 0, excess: 0 }],
    ])("%d of %d", (spent, maximum, expected) => {
        expect(calculateBudgetProgress(spent, maximum)).toMatchObject(expected);
    });
});

describe("maximum of a category", () => {
    beforeEach(() => storage.clear());

    it("is kept when the category is edited or moved, until it is removed", async () => {
        const [first, second] = await ExecuteGetCategoriesUseCase();
        await ExecuteSaveCategoryLimitUseCase(first.id, { amount: 60.5 });

        await ExecuteUpdateCategoryUseCase(first.id, { name: "Comida", icon: first.icon, color: first.color });
        await ExecuteReorderCategoriesUseCase([second.id, first.id]);
        const getFirst = async (): Promise<unknown> => (await ExecuteGetCategoriesUseCase()).find(({ id }) => id === first.id);

        expect(await getFirst()).toMatchObject({ name: "Comida", monthlyLimit: 60.5 });
        await ExecuteDeleteCategoryLimitUseCase(first.id);
        expect(await getFirst()).toMatchObject({ name: "Comida", monthlyLimit: null });
    });

    it.each([0, -1, 0.333, Number.NaN])("cannot be %d", async (amount) => {
        const [{ id }] = await ExecuteGetCategoriesUseCase();

        await expect(ExecuteSaveCategoryLimitUseCase(id, { amount })).rejects.toThrow();
        await expect(ExecuteSaveBudgetUseCase({ amount })).rejects.toThrow();
    });

    it("is optional in the categories saved before", async () => {
        const category = { id: crypto.randomUUID(), name: "Ocio", icon: "leisure", color: "#a855f7" };
        storage.set("categories", JSON.stringify([category, { ...category, monthlyLimit: "dañado" }]));

        expect((await ExecuteGetCategoriesUseCase()).map(({ monthlyLimit }) => monthlyLimit)).toEqual([null, null]);
    });

    it("does not depend on the general budget, which can also be removed", async () => {
        await ExecuteSaveBudgetUseCase({ amount: 500 });
        await ExecuteDeleteBudgetUseCase();

        expect((await ExecuteGetBudgetUseCase()).amount).toBe(0);
    });
});

describe("money available for an expense", () => {
    let cardId = "";
    let categoryId = "";

    const createData = (type: string, amount: number): object => {
        return { type, amount, categoryId, description: "", accountId: cardId, date: new Date() };
    };

    beforeEach(async () => {
        storage.clear();
        [{ id: categoryId }] = await ExecuteGetCategoriesUseCase();
        await ExecuteCreateAccountUseCase({ name: "Banco", type: "bank", icon: "🏦", initialBalance: 100 });
        ({ id: cardId } = await ExecuteCreateAccountUseCase({ name: "Visa", type: "card", icon: "💳", initialBalance: -20 }));
    });

    it("lets an account be in debt while the other accounts cover it", async () => {
        await expect(ExecuteCreateTransactionUseCase(createData("expense", 80))).resolves.toMatchObject({ amount: 80 });
        await expect(ExecuteCreateTransactionUseCase(createData("expense", 0.01))).rejects.toThrow(NO_FUNDS);
        await expect(ExecuteCreateTransactionUseCase(createData("income", 5))).resolves.toMatchObject({ amount: 5 });
    });

    it("saves nothing when there is not enough money", async () => {
        await expect(ExecuteCreateTransactionUseCase(createData("expense", 80.01))).rejects.toThrow(NO_FUNDS);

        expect(await ExecuteGetTransactionsUseCase()).toEqual([]);
    });

    it("does not count an edited expense twice", async () => {
        const { id } = await ExecuteCreateTransactionUseCase(createData("expense", 50));

        await expect(ExecuteUpdateTransactionUseCase(id, createData("expense", 80))).resolves.toMatchObject({ amount: 80 });
        await expect(ExecuteUpdateTransactionUseCase(id, createData("expense", 80.01))).rejects.toThrow(NO_FUNDS);
    });

    it("does not let an income become an expense without money", async () => {
        const { id } = await ExecuteCreateTransactionUseCase(createData("income", 10));

        await expect(ExecuteUpdateTransactionUseCase(id, createData("expense", 81))).rejects.toThrow(NO_FUNDS);
    });

    it("lets the user lower an expense even without money", async () => {
        const { id } = await ExecuteCreateTransactionUseCase(createData("expense", 80));
        await ExecuteCreateAccountUseCase({ name: "Deuda", type: "card", icon: "💳", initialBalance: -500 });

        await expect(ExecuteUpdateTransactionUseCase(id, createData("expense", 70))).resolves.toMatchObject({ amount: 70 });
        await expect(ExecuteUpdateTransactionUseCase(id, createData("expense", 71))).rejects.toThrow(NO_FUNDS);
    });
});
