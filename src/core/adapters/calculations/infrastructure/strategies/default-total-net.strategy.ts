import type { TotalNetStrategy } from "src/core/adapters/calculations/domain/interface/strategies/total-net-strategy.interface";

import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";

const CENTS_PER_UNIT = 100;

export class DefaultTotalNetStrategy implements TotalNetStrategy {
    public calculateAccountBalance(account: AccountEntity, transactions: TransactionEntity[]): number {
        const balance = transactions
            .filter((transaction) => transaction.accountId === account.id)
            .reduce((accumulatedBalance, transaction) => {
                const isIncome = transaction.type === TRANSACTION_TYPE.INCOME;

                return isIncome ? accumulatedBalance + transaction.amount : accumulatedBalance - transaction.amount;
            }, account.initialBalance);

        return this.roundToCents(balance);
    }

    public calculateTotalNet(accounts: AccountEntity[], transactions: TransactionEntity[]): number {
        const totalNet = accounts.reduce((accumulatedBalance, account) => {
            return accumulatedBalance + this.calculateAccountBalance(account, transactions);
        }, 0);

        return this.roundToCents(totalNet);
    }

    private roundToCents(amount: number): number {
        // Adding zero turns -0 into 0, which would be shown as "-$0.00"
        return Math.round(amount * CENTS_PER_UNIT) / CENTS_PER_UNIT + 0;
    }
}
