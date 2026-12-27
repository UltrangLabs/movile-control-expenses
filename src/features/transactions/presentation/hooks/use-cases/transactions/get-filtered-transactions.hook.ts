import { keepPreviousData, useQuery } from "@tanstack/react-query";

import type { QueryResult } from "src/shared/interfaces/tan-stack.interface";

import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import type { TransactionFilters } from "src/features/transactions/core/domain/types/transaction-filters.type";

import { ExecuteGetFilteredTransactionsUseCase } from "src/features/transactions/core/di/transaction.dependency";

export const useGetFilteredTransactions = (filters: TransactionFilters): QueryResult<TransactionEntity[]> => {
    const { data, isLoading, isFetching, isError, error, isSuccess, refetch } = useQuery({
        // Under "transactions", so any change to a transaction refreshes it
        queryKey: ["transactions", "filtered", filters],
        queryFn: () => ExecuteGetFilteredTransactionsUseCase(filters),
        // Keeps the list on screen while the next filter loads
        placeholderData: keepPreviousData,
    });

    return {
        data,
        isLoading,
        isFetching,
        hasError: isError,
        errorDetails: error,
        isSuccessful: isSuccess,
        refetch,
    };
};
