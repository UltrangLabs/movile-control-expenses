import { beforeEach, describe, expect, it, vi } from "vitest";

const { storage } = vi.hoisted(() => ({ storage: new Map<string, string>() }));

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

const { ExecuteCreateAccountUseCase, ExecuteGetAccountsUseCase, ExecuteUpdateAccountUseCase } =
    await import("src/features/accounts/core/di/account.dependency");
const {
    ExecuteCreateCategoryUseCase,
    ExecuteDeleteTransactionUseCase,
    ExecuteGetCategoriesUseCase,
    ExecuteGetTransactionsUseCase,
    ExecuteReorderCategoriesUseCase,
} = await import("src/features/transactions/core/di/transaction.dependency");
const { ExecuteCreateTransactionUseCase } = await import("src/features/transactions/core/di/register-transaction.dependency");

const createTransaction = async (description: string): Promise<{ id: string }> => {
    const [account] = await ExecuteGetAccountsUseCase();
    const [category] = await ExecuteGetCategoriesUseCase();

    return await ExecuteCreateTransactionUseCase({
        type: "income",
        amount: 5,
        categoryId: category.id,
        description,
        accountId: account.id,
        date: new Date(2026, 0, 1),
    });
};

describe("writes at the same time", () => {
    beforeEach(() => storage.clear());

    it("keeps every transaction", async () => {
        const first = await createTransaction("Primera");

        await Promise.all([
            createTransaction("Segunda"),
            ExecuteDeleteTransactionUseCase(first.id),
            createTransaction("Tercera"),
        ]);

        const descriptions = (await ExecuteGetTransactionsUseCase()).map(({ description }) => description);

        expect(descriptions.toSorted()).toEqual(["Segunda", "Tercera"]);
    });

    it("keeps a new category while the order is being saved", async () => {
        const ids = (await ExecuteGetCategoriesUseCase()).map(({ id }) => id).toReversed();

        await Promise.all([
            ExecuteCreateCategoryUseCase({ name: "Mascotas", icon: "other", color: "#f97316" }),
            ExecuteReorderCategoriesUseCase(ids),
        ]);

        const categories = await ExecuteGetCategoriesUseCase();

        expect(categories.map(({ name }) => name)).toContain("Mascotas");
        expect(categories.slice(0, ids.length).map(({ id }) => id)).toEqual(ids);
    });

    it("creates the initial data only once", async () => {
        const [first, second] = await Promise.all([ExecuteGetAccountsUseCase(), ExecuteGetAccountsUseCase()]);

        expect(first).toEqual(second);
        expect(await ExecuteGetAccountsUseCase()).toEqual(first);
    });

    it("does not lose an account created while the initial data is saved", async () => {
        await Promise.all([
            ExecuteCreateAccountUseCase({ name: "Visa", type: "card", icon: "💳", initialBalance: 0 }),
            ExecuteGetAccountsUseCase(),
        ]);

        expect((await ExecuteGetAccountsUseCase()).map(({ name }) => name)).toContain("Visa");
    });

    it("keeps saving after a write fails", async () => {
        const [first, second] = await Promise.allSettled([
            ExecuteUpdateAccountUseCase("missing", { name: "Visa", type: "card", icon: "💳", initialBalance: 0 }),
            ExecuteCreateAccountUseCase({ name: "Ahorros", type: "bank", icon: "🏦", initialBalance: 0 }),
        ]);

        expect([first.status, second.status]).toEqual(["rejected", "fulfilled"]);
        expect((await ExecuteGetAccountsUseCase()).map(({ name }) => name)).toContain("Ahorros");
    });
});
