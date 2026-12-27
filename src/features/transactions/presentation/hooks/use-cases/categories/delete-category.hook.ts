import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import { ExecuteDeleteCategoryUseCase } from "src/features/transactions/core/di/transaction.dependency";

interface DeleteCategoryVariables {
    readonly id: string;
    readonly replacementId: string | undefined;
}

interface UseDeleteCategoryProps {
    readonly onSettled: () => void;
}

export const useDeleteCategory = (props: UseDeleteCategoryProps): MutationResult<void, Error, DeleteCategoryVariables> => {
    const { onSettled } = props;
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        mutationFn: ({ id, replacementId }: DeleteCategoryVariables) => ExecuteDeleteCategoryUseCase(id, replacementId),
        onSettled: async () => {
            // Transactions first: they already point to the replacement when the category disappears
            await queryClient.invalidateQueries({ queryKey: ["transactions"] });
            await queryClient.invalidateQueries({ queryKey: ["categories"] });
            onSettled();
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
