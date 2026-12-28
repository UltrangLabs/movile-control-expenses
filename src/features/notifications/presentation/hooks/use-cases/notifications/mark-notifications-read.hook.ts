import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import { ExecuteMarkNotificationsReadUseCase } from "src/features/notifications/core/di/notification.dependency";

export const useMarkNotificationsRead = (): MutationResult<void, Error, string[]> => {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        mutationFn: (ids: string[]) => ExecuteMarkNotificationsReadUseCase(ids),
        onSuccess: () => queryClient.invalidateQueries({ queryKey: ["read-notifications"] }),
    });

    return {
        executeMutation: mutate,
        isPending,
        hasError: isError,
        errorDetails: error,
        isSuccessful: isSuccess,
    };
};
