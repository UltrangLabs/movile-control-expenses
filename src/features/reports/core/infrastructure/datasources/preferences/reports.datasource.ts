import { roundToCents } from "src/core/adapters/calculations/domain/helpers/round-to-cents.helper";

import type { ReportsDatasource } from "src/features/reports/core/domain/datasources/reports.datasource";
import { CategoryExpenseEntity } from "src/features/reports/core/domain/entities/category-expense.entity";
import { MonthlyExpenseEntity } from "src/features/reports/core/domain/entities/monthly-expense.entity";
import type { TransactionsReader } from "src/features/reports/core/domain/types/transactions-reader.type";
import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";

const MONTHS_PER_YEAR = 12;

/** Preferences cannot group data, so it is grouped here. With a database, these would be queries. */
export class ReportsDataSourcePreferences implements ReportsDatasource {
    public constructor(private readonly readTransactions: TransactionsReader) {}

    public async getMonthlyExpenses(year: number): Promise<MonthlyExpenseEntity[]> {
        const totals = this.groupTotals(await this.getExpenses(year), ({ date }) => date.getMonth());

        return Array.from({ length: MONTHS_PER_YEAR }, (_, month) => {
            return new MonthlyExpenseEntity({ month, total: totals.get(month) ?? 0 });
        });
    }

    public async getCategoryExpenses(year: number, month: number): Promise<CategoryExpenseEntity[]> {
        const yearExpenses = await this.getExpenses(year);
        const monthExpenses = yearExpenses.filter(({ date }) => date.getMonth() === month);
        const totals = this.groupTotals(monthExpenses, ({ categoryId }) => categoryId);

        return [...totals]
            .map(([categoryId, total]) => new CategoryExpenseEntity({ categoryId, total }))
            .toSorted((first, second) => second.total - first.total);
    }

    private async getExpenses(year: number): Promise<TransactionEntity[]> {
        const transactions = await this.readTransactions();

        return transactions.filter(({ type, date }) => type === TRANSACTION_TYPE.EXPENSE && date.getFullYear() === year);
    }

    private groupTotals<TKey>(expenses: TransactionEntity[], getKey: (expense: TransactionEntity) => TKey): Map<TKey, number> {
        const totals = new Map<TKey, number>();

        for (const expense of expenses) {
            const key = getKey(expense);
            totals.set(key, roundToCents((totals.get(key) ?? 0) + expense.amount));
        }

        return totals;
    }
}
