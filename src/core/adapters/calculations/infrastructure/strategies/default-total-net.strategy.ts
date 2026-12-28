import { sumAmounts } from "src/core/adapters/calculations/domain/helpers/money.helper";
import type { TotalNetStrategy } from "src/core/adapters/calculations/domain/interface/strategies/total-net-strategy.interface";

import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";

export class DefaultTotalNetStrategy implements TotalNetStrategy {
    public calculateAccountBalance(account: AccountEntity, transactions: TransactionEntity[]): number {
        const movements = transactions
            .filter((transaction) => transaction.accountId === account.id)
            .map(({ type, amount }) => (type === TRANSACTION_TYPE.INCOME ? amount : -amount));

        return sumAmounts([account.initialBalance, ...movements]);
    }

    public calculateTotalNet(accounts: AccountEntity[], transactions: TransactionEntity[]): number {
        return sumAmounts(accounts.map((account) => this.calculateAccountBalance(account, transactions)));
    }
}
