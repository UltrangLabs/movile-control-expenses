import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import type { TransactionRepository } from "src/features/transactions/core/domain/repositories/transaction.repository";
import type { TransactionFilters } from "src/features/transactions/core/domain/types/transaction-filters.type";

export class GetFilteredTransactionsUseCase {
    public constructor(private readonly transactionRepository: TransactionRepository) {}

    public execute(filters: TransactionFilters): Promise<TransactionEntity[]> {
        return this.transactionRepository.getFilteredTransactions(filters);
    }
}
