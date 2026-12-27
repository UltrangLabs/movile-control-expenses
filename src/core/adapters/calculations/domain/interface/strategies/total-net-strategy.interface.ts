import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";

export interface TotalNetStrategy {
    /** Uses only the transactions linked to the account. */
    calculateAccountBalance(account: AccountEntity, transactions: TransactionEntity[]): number;
    calculateTotalNet(accounts: AccountEntity[], transactions: TransactionEntity[]): number;
}
