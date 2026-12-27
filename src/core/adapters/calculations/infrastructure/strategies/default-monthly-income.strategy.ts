import { checkIsCurrentMonth } from "src/core/adapters/calculations/domain/helpers/current-month.helper";
import type { MonthlyIncomeStrategy } from "src/core/adapters/calculations/domain/interface/strategies/monthly-income-strategy.interface";

import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";

export class DefaultMonthlyIncomeStrategy implements MonthlyIncomeStrategy {
    public calculateMonthlyIncome(transactions: TransactionEntity[]): number {
        return transactions
            .filter((transaction) => {
                return transaction.type === TRANSACTION_TYPE.INCOME && checkIsCurrentMonth(transaction.date);
            })
            .reduce((accumulatedAmount, transaction) => accumulatedAmount + transaction.amount, 0);
    }
}
