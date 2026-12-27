import { describe, expect, it } from "vitest";

import { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import type { TransactionType } from "src/features/transactions/core/domain/enums/transaction.enum";

import { ReportsDataSourcePreferences } from "src/features/reports/core/infrastructure/datasources/preferences/reports.datasource";

const createTransaction = (
    categoryId: string,
    amount: number,
    date: Date,
    type: TransactionType = "expense",
): TransactionEntity => {
    return new TransactionEntity({
        id: crypto.randomUUID(),
        type,
        amount,
        categoryId,
        description: "",
        accountId: "account",
        date,
    });
};

const datasource = new ReportsDataSourcePreferences(async () => [
    createTransaction("food", 0.1, new Date(2026, 0, 1)),
    createTransaction("food", 0.2, new Date(2026, 0, 31, 23, 59, 59)),
    createTransaction("home", 50, new Date(2026, 0, 15)),
    createTransaction("food", 7, new Date(2026, 11, 31, 23, 59, 59)),
    createTransaction("food", 1000, new Date(2025, 0, 15)),
    createTransaction("food", 1000, new Date(2026, 0, 15), "income"),
]);

describe("ReportsDataSourcePreferences", () => {
    it("adds the expenses of each month of the year, without income", async () => {
        const expenses = await datasource.getMonthlyExpenses(2026);

        expect(expenses.map(({ total }) => total)).toEqual([50.3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 7]);
    });

    it("groups the expenses of a month by category, from highest to lowest", async () => {
        expect(await datasource.getCategoryExpenses(2026, 0)).toEqual([
            { categoryId: "home", total: 50 },
            { categoryId: "food", total: 0.3 },
        ]);
        expect(await datasource.getCategoryExpenses(2026, 5)).toEqual([]);
    });
});
