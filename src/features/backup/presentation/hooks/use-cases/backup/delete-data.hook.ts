import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import { ExecuteDeleteDataUseCase } from "src/features/backup/core/di/backup.dependency";

interface UseDeleteDataProps {
    readonly onSuccess: () => void;
}

export const useDeleteData = ({ onSuccess }: UseDeleteDataProps): MutationResult<void, Error, void> => {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        meta: { hasInlineError: true },
        mutationFn: () => ExecuteDeleteDataUseCase(),
        // Everything changed, so every query is refreshed
        onSuccess: async () => {
            await queryClient.invalidateQueries();
            onSuccess();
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
