import { checkIsCurrentMonth } from "src/core/adapters/calculations/domain/helpers/current-month.helper";
import { sumAmounts } from "src/core/adapters/calculations/domain/helpers/money.helper";
import type { MonthlyExpensesStrategy } from "src/core/adapters/calculations/domain/interface/strategies/monthly-expenses-strategy.interface";

import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";

export class DefaultMonthlyExpensesStrategy implements MonthlyExpensesStrategy {
    public calculateMonthlyExpenses(transactions: TransactionEntity[]): number {
        const monthTransactions = transactions.filter(({ type, date }) => {
            return type === TRANSACTION_TYPE.EXPENSE && checkIsCurrentMonth(date);
        });

        return sumAmounts(monthTransactions.map(({ amount }) => amount));
    }
}
