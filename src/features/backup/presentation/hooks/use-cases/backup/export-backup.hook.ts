import { useMutation } from "@tanstack/react-query";

import type { MutationResult } from "src/shared/interfaces/tan-stack.interface";

import { ExecuteExportBackupUseCase } from "src/features/backup/core/di/backup.dependency";

export const useExportBackup = (): MutationResult<string, Error, void> => {
    const { mutate, isPending, isError, error, isSuccess } = useMutation({
        meta: { hasInlineError: true },
        mutationFn: () => ExecuteExportBackupUseCase(),
    });

    return {
        executeMutation: mutate,
        isPending,
        hasError: isError,
        errorDetails: error,
        isSuccessful: isSuccess,
    };
};
