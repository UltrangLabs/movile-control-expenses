import type { CurrencyCode } from "src/core/adapters/format/domain/constants/currency.constant";
import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";

import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";

export interface BackupDto {
    version: number;
    createdAt: Date;
    accounts: AccountEntity[];
    categories: CategoryEntity[];
    transactions: TransactionEntity[];
    budget: number;
    currency: CurrencyCode | null;
}

export class BackupDtoImpl implements BackupDto {
    public readonly version: number;
    public readonly createdAt: Date;
    public readonly accounts: AccountEntity[];
    public readonly categories: CategoryEntity[];
    public readonly transactions: TransactionEntity[];
    public readonly budget: number;
    public readonly currency: CurrencyCode | null;

    private constructor(props: BackupDto) {
        const { version, createdAt, accounts, categories, transactions, budget, currency } = props;

        this.version = version;
        this.createdAt = createdAt;
        this.accounts = accounts;
        this.categories = categories;
        this.transactions = transactions;
        this.budget = budget;
        this.currency = currency;
    }

    public static create(data: unknown, validator: EntityValidator<BackupDto>): BackupDto {
        const { version, createdAt, accounts, categories, transactions, budget, currency } = validator.validate(data);

        return new BackupDtoImpl({ version, createdAt, accounts, categories, transactions, budget, currency });
    }
}
