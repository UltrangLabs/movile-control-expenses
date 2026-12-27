import type { TransactionType } from "src/features/transactions/core/domain/enums/transaction.enum";

/** A missing filter includes every value. */
export interface TransactionFilters {
    type?: TransactionType;
    categoryId?: string;
}
