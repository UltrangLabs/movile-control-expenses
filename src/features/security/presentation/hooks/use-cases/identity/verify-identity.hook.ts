import { useMutation } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import { ExecuteVerifyIdentityUseCase } from "src/features/security/core/di/security.dependency";

export const useVerifyIdentity = (): MutationResult<boolean, Error, void> => {
    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        meta: { hasInlineError: true },
        mutationFn: () => ExecuteVerifyIdentityUseCase(),
    });

    return {
        executeMutation: mutate,
        isPending,
        hasError: isError,
        errorDetails: error,
        isSuccessful: isSuccess,
    };
};
