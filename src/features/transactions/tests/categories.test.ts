import { beforeEach, describe, expect, it, vi } from "vitest";

const storage = vi.hoisted(() => new Map<string, string>());

vi.mock("@capacitor/preferences", () => ({
    Preferences: {
        get: async ({ key }: { key: string }): Promise<{ value: string | null }> => ({ value: storage.get(key) ?? null }),
        set: async ({ key, value }: { key: string; value: string }): Promise<void> => {
            storage.set(key, value);
        },
    },
}));

const {
    ExecuteCreateCategoryUseCase,
    ExecuteDeleteCategoryUseCase,
    ExecuteGetCategoriesUseCase,
    ExecuteGetTransactionsUseCase,
    ExecuteReorderCategoriesUseCase,
    ExecuteUpdateCategoryUseCase,
} = await import("src/features/transactions/core/di/transaction.dependency");
const { ExecuteCreateTransactionUseCase } = await import("src/features/transactions/core/di/register-transaction.dependency");

const CATEGORY = { name: "Mascotas", icon: "pets", color: "#22c55e" };

const createTransaction = async (categoryId: string): Promise<void> => {
    await ExecuteCreateTransactionUseCase({
        type: "income",
        amount: 10,
        categoryId,
        description: "",
        accountId: crypto.randomUUID(),
        date: new Date(),
    });
};

const getNames = async (): Promise<string[]> => (await ExecuteGetCategoriesUseCase()).map(({ name }) => name);

describe("categories", () => {
    beforeEach(() => storage.clear());

    it("rejects a repeated name, but allows saving a category with its own name", async () => {
        const { id } = await ExecuteCreateCategoryUseCase(CATEGORY);

        await expect(ExecuteCreateCategoryUseCase({ ...CATEGORY, name: " mascotas " })).rejects.toThrow("Ya existe");
        await expect(ExecuteUpdateCategoryUseCase(id, { ...CATEGORY, color: "#ef4444" })).resolves.toMatchObject({ id });
    });

    it("keeps the chosen order and never loses a category", async () => {
        const [first, second, ...others] = await ExecuteGetCategoriesUseCase();

        await ExecuteReorderCategoriesUseCase([second.id, "unknown", first.id]);

        expect(await getNames()).toEqual([second, first, ...others].map(({ name }) => name));
    });

    it("moves the transactions of a deleted category to the chosen one", async () => {
        const [first, second, third] = await ExecuteGetCategoriesUseCase();
        await createTransaction(first.id);
        await createTransaction(third.id);

        await expect(ExecuteDeleteCategoryUseCase(first.id)).rejects.toThrow("Elige a qué categoría");
        await expect(ExecuteDeleteCategoryUseCase(first.id, first.id)).rejects.toThrow("Elige a qué categoría");
        await ExecuteDeleteCategoryUseCase(first.id, second.id);

        const transactions = await ExecuteGetTransactionsUseCase();
        expect(transactions.map(({ categoryId }) => categoryId)).toEqual([second.id, third.id]);
        expect(await getNames()).not.toContain(first.name);
    });

    it("does not delete the last category", async () => {
        const [last, ...others] = await ExecuteGetCategoriesUseCase();

        for (const { id } of others) {
            await ExecuteDeleteCategoryUseCase(id);
        }

        await expect(ExecuteDeleteCategoryUseCase(last.id)).rejects.toThrow("Debe quedar al menos una");
    });

    it("shows a default icon when the stored one is not in the catalog", async () => {
        storage.set("categories", JSON.stringify([{ id: "1", name: "Ocio", icon: "🎬", color: "#a855f7" }]));

        expect(await ExecuteGetCategoriesUseCase()).toMatchObject([{ name: "Ocio", icon: "other" }]);
    });
});
