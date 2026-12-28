import type { CurrencyCode } from "src/core/adapters/format/domain/constants/currency.constant";

import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import type { BudgetEntity } from "src/features/transactions/core/domain/entities/budget.entity";
import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";

/** The data is read through the features that own it. */
export interface BackupReaders {
    readAccounts: () => Promise<AccountEntity[]>;
    readCategories: () => Promise<CategoryEntity[]>;
    readTransactions: () => Promise<TransactionEntity[]>;
    readBudget: () => Promise<BudgetEntity>;
    readCurrency: () => Promise<CurrencyCode | null>;
}
