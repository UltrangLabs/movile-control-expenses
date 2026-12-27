import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import { ExecuteDeleteAccountUseCase } from "src/features/accounts/core/di/account.dependency";

interface UseDeleteAccountProps {
    readonly onSettled: () => void;
}

export const useDeleteAccount = ({ onSettled }: UseDeleteAccountProps): MutationResult<void, Error, string> => {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        mutationFn: ExecuteDeleteAccountUseCase,
        onSettled: async () => {
            await queryClient.invalidateQueries({ queryKey: ["accounts"] });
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
