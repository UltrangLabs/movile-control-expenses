import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import { ExecuteChangeLockUseCase } from "src/features/security/core/di/security.dependency";

export const useChangeLock = (): MutationResult<boolean, Error, boolean> => {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        meta: { hasInlineError: true },
        mutationFn: ExecuteChangeLockUseCase,
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["identity-lock"] }),
    });

    return {
        executeMutation: mutate,
        isPending,
        hasError: isError,
        errorDetails: error,
        isSuccessful: isSuccess,
    };
};
