import { useQuery } from "@tanstack/react-query";

import type { QueryResult } from "src/shared/interfaces/tan-stack.interface";

import type { MonthlyExpenseEntity } from "src/features/reports/core/domain/entities/monthly-expense.entity";

import { ExecuteGetMonthlyExpensesUseCase } from "src/features/reports/core/di/reports.dependency";

export const useGetMonthlyExpenses = (year: number): QueryResult<MonthlyExpenseEntity[]> => {
    const { data, isLoading, isFetching, isError, error, isSuccess, refetch } = useQuery({
        // Under "transactions", so any change in them also refreshes the report
        queryKey: ["transactions", "reports", "months", year],
        queryFn: () => ExecuteGetMonthlyExpensesUseCase(year),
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
