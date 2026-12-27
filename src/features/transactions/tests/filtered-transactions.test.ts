import { beforeEach, describe, expect, it, vi } from "vitest";

const { storage } = vi.hoisted(() => ({ storage: new Map<string, string>() }));

vi.mock("@capacitor/preferences", () => ({
    Preferences: {
        get: async ({ key }: { key: string }): Promise<{ value: string | null }> => ({ value: storage.get(key) ?? null }),
        set: async ({ key, value }: { key: string; value: string }): Promise<void> => {
            storage.set(key, value);
        },
    },
}));

const { ExecuteGetFilteredTransactionsUseCase } = await import("src/features/transactions/core/di/transaction.dependency");

const createTransaction = (id: string, type: string, categoryId: string, day: number): Record<string, unknown> => ({
    id,
    type,
    categoryId,
    amount: 10,
    description: "",
    accountId: "account",
    date: new Date(2026, 0, day),
});

describe("filtered transactions", () => {
    beforeEach(() => {
        const transactions = [
            createTransaction("old-food", "expense", "food", 1),
            createTransaction("new-food", "expense", "food", 20),
            createTransaction("salary", "income", "work", 10),
            createTransaction("refund", "income", "food", 15),
        ];

        storage.set("transactions", JSON.stringify(transactions));
    });

    it.each([
        { filters: {}, expected: ["new-food", "refund", "salary", "old-food"] },
        { filters: { type: "expense" as const }, expected: ["new-food", "old-food"] },
        { filters: { categoryId: "food" }, expected: ["new-food", "refund", "old-food"] },
        { filters: { type: "income" as const, categoryId: "food" }, expected: ["refund"] },
        { filters: { type: "expense" as const, categoryId: "work" }, expected: [] },
    ])("returns the newest first for $filters", async ({ filters, expected }) => {
        const transactions = await ExecuteGetFilteredTransactionsUseCase(filters);

        expect(transactions.map(({ id }) => id)).toEqual(expected);
    });
});
