import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";

import { ExecuteUpdateTransactionUseCase } from "src/features/transactions/core/di/register-transaction.dependency";

interface UseUpdateTransactionProps {
    readonly onClose: () => void;
}

export const useUpdateTransaction = ({
    onClose,
}: UseUpdateTransactionProps): MutationResult<TransactionEntity, Error, { id: string; data: unknown }> => {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error } = useMutation({
        meta: { hasInlineError: true },
        mutationFn: async ({ id, data }: { id: string; data: unknown }) => {
            return await ExecuteUpdateTransactionUseCase(id, data);
        },
        onSuccess() {
            queryClient.invalidateQueries({ queryKey: ["transactions"] });
            onClose();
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
