import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import {
    ExecuteDeleteBudgetUseCase,
    ExecuteDeleteCategoryLimitUseCase,
} from "src/features/transactions/core/di/transaction.dependency";

interface UseDeleteBudgetProps {
    /** When it is missing, the general budget is deleted. */
    readonly categoryId: string | undefined;
    readonly onSuccess: () => void;
}

export const useDeleteBudget = ({ categoryId, onSuccess }: UseDeleteBudgetProps): MutationResult<void, Error, void> => {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        mutationFn: () => (categoryId ? ExecuteDeleteCategoryLimitUseCase(categoryId) : ExecuteDeleteBudgetUseCase()),
        onSuccess: async () => {
            await queryClient.invalidateQueries({ queryKey: [categoryId ? "categories" : "budget"] });
            onSuccess();
        },
    });

    return {
        executeMutation: mutate,
        isPending,
        hasError: isError,
        errorDetails: error,
        isSuccessful: isSuccess,
    };
};
