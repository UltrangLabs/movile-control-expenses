import { useMutation, useQueryClient } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import type { BackupEntity } from "src/features/backup/core/domain/entities/backup.entity";

import { ExecuteRestoreBackupUseCase } from "src/features/backup/core/di/backup.dependency";

export const useRestoreBackup = (): MutationResult<void, Error, BackupEntity> => {
    const queryClient = useQueryClient();

    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        meta: { hasInlineError: true },
        mutationFn: ExecuteRestoreBackupUseCase,
        // Everything changed, so every query is refreshed
        onSuccess: () => queryClient.invalidateQueries(),
    });

    return {
        executeMutation: mutate,
        isPending,
        hasError: isError,
        errorDetails: error,
        isSuccessful: isSuccess,
    };
};
