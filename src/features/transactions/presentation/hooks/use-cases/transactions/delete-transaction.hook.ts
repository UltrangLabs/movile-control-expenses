import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import { ExecuteDeleteTransactionUseCase } from "src/features/transactions/core/di/transaction.dependency";

interface UseDeleteTransactionProps {
    readonly onSuccess: () => void;
}

export const useDeleteTransaction = ({ onSuccess }: UseDeleteTransactionProps): MutationResult<void, Error, string> => {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error } = useMutation({
        mutationFn: async (id: string) => {
            return await ExecuteDeleteTransactionUseCase(id);
        },
        onSuccess() {
            queryClient.invalidateQueries({ queryKey: ["transactions"] });
            onSuccess();
        },
    });

    return {
        executeMutation: mutate,
        isPending,
        hasError: isError,
        errorDetails: error,
        isSuccessful: !isError,
    };
};
