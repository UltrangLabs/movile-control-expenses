import type { ReactElement } from "react";

import { ConfirmDialog } from "src/shared/ui/components/confirm-dialog";

import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";

import { useDeleteAccount } from "src/features/accounts/presentation/hooks/use-cases/accounts/delete-account.hook";

interface DeleteAccountDialogProps {
    readonly account: AccountEntity;
    readonly hasTransactions: boolean;
    readonly onClose: () => void;
}

export const DeleteAccountDialog = (props: DeleteAccountDialogProps): ReactElement => {
    const { account, hasTransactions, onClose: handleClose } = props;
    const { executeMutation, isPending } = useDeleteAccount({ onSettled: handleClose });

    const handleDeleteConfirm = (): void => executeMutation(account.id);
    const handleConfirm = hasTransactions ? undefined : handleDeleteConfirm;

    return (
        <ConfirmDialog
            title={hasTransactions ? "No se puede eliminar" : "Eliminar cuenta"}
            description={
                hasTransactions
                    ? `"${account.name}" tiene transacciones. Para eliminarla, primero bórralas o cámbialas de cuenta.`
                    : `Se eliminará "${account.name}". Esta acción no se puede deshacer.`
            }
            confirmLabel="Eliminar"
            isPending={isPending}
            onClose={handleClose}
            onConfirm={handleConfirm}
        />
    );
};
