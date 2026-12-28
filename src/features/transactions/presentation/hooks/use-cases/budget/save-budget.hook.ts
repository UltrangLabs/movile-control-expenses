import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import {
    ExecuteSaveBudgetUseCase,
    ExecuteSaveCategoryLimitUseCase,
} from "src/features/transactions/core/di/transaction.dependency";

interface UseSaveBudgetProps {
    /** When it is missing, the general budget is saved. */
    readonly categoryId: string | undefined;
    readonly onSuccess: () => void;
}

export const useSaveBudget = ({ categoryId, onSuccess }: UseSaveBudgetProps): MutationResult<unknown, Error, unknown> => {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error } = useMutation({
        meta: { hasInlineError: true },
        mutationFn: async (amount: unknown): Promise<unknown> => {
            return categoryId
                ? await ExecuteSaveCategoryLimitUseCase(categoryId, { amount })
                : await ExecuteSaveBudgetUseCase({ amount });
        },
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
        isSuccessful: !isError,
    };
};
