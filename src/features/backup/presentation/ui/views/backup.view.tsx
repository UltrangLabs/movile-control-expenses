import type { ReactElement } from "react";

import { SubPageHeader } from "src/shared/ui/components/sub-page-header";

import { ExportBackupCard } from "src/features/backup/presentation/ui/components/backup/export-backup-card";
import { RestoreBackupCard } from "src/features/backup/presentation/ui/components/backup/restore-backup-card";

export const BackupView = (): ReactElement => {
    return (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-4 pb-10 animate-slide-up md:p-8">
            <SubPageHeader title="Respaldo y Restauración" />
            <ExportBackupCard />
            <RestoreBackupCard />
        </div>
    );
};
