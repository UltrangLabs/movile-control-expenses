import type { ReactElement } from "react";
import { Download } from "lucide-react";

import { ICON_SIZES } from "src/shared/constants/theme.constant";

import { useExportBackupCard } from "src/features/backup/presentation/hooks/logic/backup/use-export-backup-card.hook";
import { BackupCard } from "src/features/backup/presentation/ui/components/backup/backup-card";

export const ExportBackupCard = (): ReactElement => {
    const { isPending, errorMessage, successMessage, handleExportClick } = useExportBackupCard();

    return (
        <BackupCard
            title="Crear respaldo"
            description="Guarda en un archivo tus cuentas, transacciones, categorías y presupuesto. Úsalo para cambiar de teléfono o recuperar tus datos."
            warning="El archivo no está cifrado: quien lo tenga puede ver tus finanzas. Guárdalo en un lugar seguro."
            icon={<Download size={ICON_SIZES.huge} aria-hidden="true" />}
            errorMessage={errorMessage}
            successMessage={successMessage}
        >
            <button
                type="button"
                onClick={handleExportClick}
                disabled={isPending}
                className="min-h-12 w-full rounded-xl bg-primary text-sm font-bold text-white disabled:opacity-50"
            >
                {isPending ? "Creando respaldo..." : "Crear respaldo"}
            </button>
        </BackupCard>
    );
};
