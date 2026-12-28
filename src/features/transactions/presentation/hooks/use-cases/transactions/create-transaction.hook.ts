import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";

import { ExecuteCreateTransactionUseCase } from "src/features/transactions/core/di/register-transaction.dependency";

interface UseSaveTransactionProps {
    readonly onClose: () => void;
}

export const useCreateTransaction = (props: UseSaveTransactionProps): MutationResult<TransactionEntity, Error, unknown> => {
    const { onClose } = props;

    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error } = useMutation({
        meta: { hasInlineError: true },
        mutationFn: (transactionDto: unknown) => {
            return ExecuteCreateTransactionUseCase(transactionDto);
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
