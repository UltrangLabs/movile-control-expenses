import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import type { BudgetEntity } from "src/features/transactions/core/domain/entities/budget.entity";

import { ExecuteSaveBudgetUseCase } from "src/features/transactions/core/di/transaction.dependency";

interface UseSaveBudgetProps {
    readonly onSuccess: () => void;
}

export const useSaveBudget = ({ onSuccess }: UseSaveBudgetProps): MutationResult<BudgetEntity, Error, unknown> => {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error } = useMutation({
        meta: { hasInlineError: true },
        mutationFn: async (budgetAmount: unknown) => {
            return await ExecuteSaveBudgetUseCase({ amount: budgetAmount });
        },
        onSuccess() {
            queryClient.invalidateQueries({ queryKey: ["budget"] });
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
