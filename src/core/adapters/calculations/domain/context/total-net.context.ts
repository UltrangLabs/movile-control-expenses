import type { TotalNetStrategy } from "src/core/adapters/calculations/domain/interface/strategies/total-net-strategy.interface";

import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";

export class TotalNetContext implements TotalNetStrategy {
    private strategy!: TotalNetStrategy;

    public constructor(strategy: TotalNetStrategy) {
        this.setStrategy(strategy);
    }

    public setStrategy(strategy: TotalNetStrategy): void {
        this.strategy = strategy;
    }

    public calculateAccountBalance(account: AccountEntity, transactions: TransactionEntity[]): number {
        return this.strategy.calculateAccountBalance(account, transactions);
    }

    public calculateTotalNet(accounts: AccountEntity[], transactions: TransactionEntity[]): number {
        return this.strategy.calculateTotalNet(accounts, transactions);
    }
}
