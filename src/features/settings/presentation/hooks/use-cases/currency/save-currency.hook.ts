import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import { ExecuteSaveCurrencyUseCase } from "src/features/settings/core/di/settings.dependency";

interface UseSaveCurrencyProps {
    readonly onSuccess: () => void;
}

export const useSaveCurrency = ({ onSuccess }: UseSaveCurrencyProps): MutationResult<void, Error, string> => {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        meta: { hasInlineError: true },
        mutationFn: (code: string) => ExecuteSaveCurrencyUseCase(code),
        onSuccess: async () => {
            onSuccess();
            await queryClient.invalidateQueries({ queryKey: ["currency"] });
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
