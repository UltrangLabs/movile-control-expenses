import { useQuery } from "@tanstack/react-query";

import type { QueryResult } from "src/shared/interfaces/tan-stack.interface";

import type { CategoryExpenseEntity } from "src/features/reports/core/domain/entities/category-expense.entity";

import { ExecuteGetCategoryExpensesUseCase } from "src/features/reports/core/di/reports.dependency";

export const useGetCategoryExpenses = (year: number, month: number): QueryResult<CategoryExpenseEntity[]> => {
    const { data, isLoading, isFetching, isError, error, isSuccess, refetch } = useQuery({
        // Under "transactions", so any change in them also refreshes the report
        queryKey: ["transactions", "reports", "categories", year, month],
        queryFn: () => ExecuteGetCategoryExpensesUseCase(year, month),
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
