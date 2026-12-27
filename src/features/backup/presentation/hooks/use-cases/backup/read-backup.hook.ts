import { useMutation } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import type { BackupEntity } from "src/features/backup/core/domain/entities/backup.entity";

import { ExecuteReadBackupUseCase } from "src/features/backup/core/di/backup.dependency";

export const useReadBackup = (): MutationResult<BackupEntity, Error, File> => {
    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        meta: { hasInlineError: true },
        mutationFn: async (file: File) => ExecuteReadBackupUseCase(await file.text()),
    });

    return {
        executeMutation: mutate,
        isPending,
        hasError: isError,
        errorDetails: error,
        isSuccessful: isSuccess,
    };
};
