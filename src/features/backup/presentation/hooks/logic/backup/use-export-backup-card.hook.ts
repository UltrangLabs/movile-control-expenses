import { useState } from "react";

import { getErrorMessage } from "src/shared/helpers/error-message.helper";

import { useExportBackup } from "src/features/backup/presentation/hooks/use-cases/backup/export-backup.hook";

export interface UseExportBackupCardReturn {
    isPending: boolean;
    errorMessage: string;
    successMessage: string;
    handleExportClick: () => void;
}

export const useExportBackupCard = (): UseExportBackupCardReturn => {
    const [location, setLocation] = useState("");
    const { executeMutation, isPending, errorDetails } = useExportBackup();

    const handleExportClick = (): void => {
        setLocation("");
        executeMutation(undefined, { onSuccess: setLocation });
    };

    return {
        isPending,
        errorMessage: errorDetails ? getErrorMessage(errorDetails) : "",
        successMessage: location ? `Respaldo guardado en ${location}` : "",
        handleExportClick,
    };
};
