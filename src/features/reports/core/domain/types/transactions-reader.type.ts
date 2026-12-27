import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";

/** Reports only read transactions. How they are stored belongs to that feature. */
export type TransactionsReader = () => Promise<TransactionEntity[]>;
