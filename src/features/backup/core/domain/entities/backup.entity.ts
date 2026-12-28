import type { CurrencyCode } from "src/core/adapters/format/domain/constants/currency.constant";

import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";

/** Increase it when the format changes in a way that older versions of the app cannot read. */
export const BACKUP_VERSION = 1;

interface BackupEntityProps {
    version: number;
    createdAt: Date;
    accounts: AccountEntity[];
    categories: CategoryEntity[];
    transactions: TransactionEntity[];
    budget: number;
    currency: CurrencyCode | null;
}

export class BackupEntity {
    public readonly version: number;
    public readonly createdAt: Date;
    public readonly accounts: AccountEntity[];
    public readonly categories: CategoryEntity[];
    public readonly transactions: TransactionEntity[];
    /** Zero when there is no budget. */
    public readonly budget: number;
    /** Null when it was not chosen or the backup is from before it existed. */
    public readonly currency: CurrencyCode | null;

    public constructor(props: BackupEntityProps) {
        const { version, createdAt, accounts, categories, transactions, budget, currency } = props;

        this.version = version;
        this.createdAt = createdAt;
        this.accounts = accounts;
        this.categories = categories;
        this.transactions = transactions;
        this.budget = budget;
        this.currency = currency;
    }
}
