import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import { ExecuteAcceptTermsUseCase } from "src/features/legal/core/di/legal.dependency";

export const useAcceptTerms = (): MutationResult<void, Error, void> => {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        meta: { hasInlineError: true },
        mutationFn: () => ExecuteAcceptTermsUseCase(),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["terms"] }),
    });

    return {
        executeMutation: mutate,
        isPending,
        hasError: isError,
        errorDetails: error,
        isSuccessful: isSuccess,
    };
};
