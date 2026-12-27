import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { calculateMonthlyExpenses, calculateMonthlyIncome } from "src/core/adapters/calculations/di/calculations.dependencies";

import { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import type { TransactionType } from "src/features/transactions/core/domain/enums/transaction.enum";

const createTransaction = (type: TransactionType, amount: number, date: Date): TransactionEntity => {
    return new TransactionEntity({
        id: crypto.randomUUID(),
        type,
        amount,
        categoryId: "category",
        categoryName: "Ocio",
        description: "Ocio",
        accountId: "account",
        date,
    });
};

describe("monthly totals", () => {
    beforeEach(() => {
        vi.useFakeTimers();
        vi.setSystemTime(new Date(2026, 11, 26));
    });

    afterEach(() => {
        vi.useRealTimers();
    });

    it("only counts the current month of the current year", () => {
        const transactions = [
            createTransaction("expense", 10, new Date(2026, 11, 1)),
            createTransaction("expense", 5, new Date(2026, 11, 31, 23, 59)),
            createTransaction("expense", 100, new Date(2026, 10, 30, 23, 59)),
            createTransaction("expense", 100, new Date(2025, 11, 26)),
            createTransaction("income", 40, new Date(2026, 11, 15)),
        ];

        expect(calculateMonthlyExpenses(transactions)).toBe(15);
        expect(calculateMonthlyIncome(transactions)).toBe(40);
    });
});
