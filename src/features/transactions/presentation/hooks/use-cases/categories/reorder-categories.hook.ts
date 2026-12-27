import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import { ExecuteReorderCategoriesUseCase } from "src/features/transactions/core/di/transaction.dependency";

export const useReorderCategories = (): MutationResult<void, Error, string[]> => {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        // One at a time, so two quick changes are saved in the order they were made
        scope: { id: "categories-order" },
        mutationFn: ExecuteReorderCategoriesUseCase,
        onSettled: () => queryClient.invalidateQueries({ queryKey: ["categories"] }),
    });

    return {
        executeMutation: mutate,
        isPending,
        hasError: isError,
        errorDetails: error,
        isSuccessful: isSuccess,
    };
};
