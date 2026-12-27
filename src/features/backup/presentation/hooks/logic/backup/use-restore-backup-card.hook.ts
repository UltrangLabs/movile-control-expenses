import { type ChangeEvent, useState } from "react";

import { getErrorMessage } from "src/shared/helpers/error-message.helper";

import type { BackupEntity } from "src/features/backup/core/domain/entities/backup.entity";

import { useReadBackup } from "src/features/backup/presentation/hooks/use-cases/backup/read-backup.hook";
import { useRestoreBackup } from "src/features/backup/presentation/hooks/use-cases/backup/restore-backup.hook";

export interface UseRestoreBackupCardReturn {
    /** Backup already checked, waiting for the user to confirm. */
    backup: BackupEntity | null;
    isReading: boolean;
    isRestoring: boolean;
    errorMessage: string;
    successMessage: string;
    handleFileChange: (event: ChangeEvent<HTMLInputElement>) => void;
    handleRestoreConfirm: () => void;
    handleRestoreCancel: () => void;
}

export const useRestoreBackupCard = (): UseRestoreBackupCardReturn => {
    const [backup, setBackup] = useState<BackupEntity | null>(null);
    const [message, setMessage] = useState({ error: "", success: "" });
    const { executeMutation: readBackup, isPending: isReading } = useReadBackup();
    const { executeMutation: restoreBackup, isPending: isRestoring } = useRestoreBackup();

    const showError = (error: Error): void => setMessage({ error: getErrorMessage(error), success: "" });

    const handleFileChange = (event: ChangeEvent<HTMLInputElement>): void => {
        const file = event.target.files?.[0];
        setMessage({ error: "", success: "" });

        if (file) {
            readBackup(file, { onSuccess: setBackup, onError: showError });
        }

        // Allows choosing the same file again
        event.target.value = "";
    };

    const handleRestoreConfirm = (): void => {
        if (!backup) {
            return;
        }

        restoreBackup(backup, {
            onSuccess: () => setMessage({ error: "", success: "Tus datos se restauraron correctamente" }),
            onError: showError,
            onSettled: () => setBackup(null),
        });
    };

    return {
        backup,
        isReading,
        isRestoring,
        errorMessage: message.error,
        successMessage: message.success,
        handleFileChange,
        handleRestoreConfirm,
        handleRestoreCancel: () => setBackup(null),
    };
};
