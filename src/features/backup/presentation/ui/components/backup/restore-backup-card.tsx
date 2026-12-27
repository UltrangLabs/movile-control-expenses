import type { ReactElement } from "react";
import { Upload } from "lucide-react";

import { ICON_SIZES } from "src/shared/constants/theme.constant";

import { useRestoreBackupCard } from "src/features/backup/presentation/hooks/logic/backup/use-restore-backup-card.hook";
import { BackupCard } from "src/features/backup/presentation/ui/components/backup/backup-card";
import { RestoreBackupDialog } from "src/features/backup/presentation/ui/components/backup/restore-backup-dialog";

export const RestoreBackupCard = (): ReactElement => {
    const { backup, isReading, isRestoring, errorMessage, successMessage, ...handlers } = useRestoreBackupCard();
    const { handleFileChange, handleRestoreConfirm, handleRestoreCancel } = handlers;

    return (
        <BackupCard
            title="Restaurar respaldo"
            description="Elige un archivo de respaldo. Antes de cambiar algo, verás su fecha y su contenido."
            warning="Restaurar reemplaza todos los datos actuales de la app. Si los necesitas, crea antes un respaldo."
            icon={<Upload size={ICON_SIZES.huge} aria-hidden="true" />}
            errorMessage={errorMessage}
            successMessage={successMessage}
        >
            {/* Without "accept": some Android apps give the file a generic type and it could not be chosen */}
            <label className="flex min-h-12 w-full cursor-pointer items-center justify-center rounded-xl border border-border-strong text-sm font-bold text-primary-light focus-within:ring-2 focus-within:ring-primary-light">
                {isReading ? "Revisando archivo..." : "Elegir archivo"}
                <input type="file" onChange={handleFileChange} disabled={isReading} className="sr-only" />
            </label>

            {backup && (
                <RestoreBackupDialog
                    backup={backup}
                    isPending={isRestoring}
                    onClose={handleRestoreCancel}
                    onConfirm={handleRestoreConfirm}
                />
            )}
        </BackupCard>
    );
};
