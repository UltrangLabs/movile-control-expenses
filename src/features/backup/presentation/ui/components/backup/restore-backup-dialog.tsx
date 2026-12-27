import type { ReactElement } from "react";

import { dateFormatHelper, timeFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import { ConfirmDialog } from "src/shared/ui/components/confirm-dialog";

import type { BackupEntity } from "src/features/backup/core/domain/entities/backup.entity";

interface RestoreBackupDialogProps {
    readonly backup: BackupEntity;
    readonly isPending: boolean;
    readonly onClose: () => void;
    readonly onConfirm: () => void;
}

export const RestoreBackupDialog = (props: RestoreBackupDialogProps): ReactElement => {
    const { backup, isPending, onClose: handleClose, onConfirm: handleConfirm } = props;

    const contents = [
        { label: "Cuentas", count: backup.accounts.length },
        { label: "Transacciones", count: backup.transactions.length },
        { label: "Categorías", count: backup.categories.length },
    ];

    return (
        <ConfirmDialog
            title="¿Reemplazar todos tus datos?"
            description={`Se borrarán los datos actuales y se usarán los del respaldo del ${dateFormatHelper(backup.createdAt)} (${timeFormatHelper(backup.createdAt)}). No se puede deshacer.`}
            confirmLabel="Reemplazar"
            isPending={isPending}
            onClose={handleClose}
            onConfirm={handleConfirm}
        >
            <dl className="mt-4 space-y-2 rounded-xl bg-surface-overlay p-3 text-sm">
                {contents.map(({ label, count }) => (
                    <div key={label} className="flex justify-between">
                        <dt className="text-foreground-muted">{label}</dt>
                        <dd className="text-white">{count}</dd>
                    </div>
                ))}
            </dl>
        </ConfirmDialog>
    );
};
