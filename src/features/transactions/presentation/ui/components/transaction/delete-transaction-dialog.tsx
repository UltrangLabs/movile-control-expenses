import type { ReactElement } from "react";

import { ConfirmDialog } from "src/shared/ui/components/confirm-dialog";

import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";

import { useDeleteTransaction } from "src/features/transactions/presentation/hooks/use-cases/transactions/delete-transaction.hook";

interface DeleteTransactionDialogProps {
    readonly transaction: TransactionEntity;
    readonly onClose: () => void;
    readonly onDelete: () => void;
}

export const DeleteTransactionDialog = (props: DeleteTransactionDialogProps): ReactElement => {
    const { transaction, onClose: handleClose, onDelete } = props;
    const { executeMutation, isPending } = useDeleteTransaction({ onSuccess: onDelete });

    const transactionName = transaction.description ? `"${transaction.description}"` : "esta transacción";

    const handleDeleteConfirm = (): void => executeMutation(transaction.id);

    return (
        <ConfirmDialog
            title="Eliminar transacción"
            description={`Se eliminará ${transactionName} y se actualizará el saldo de su cuenta.`}
            confirmLabel="Eliminar"
            isPending={isPending}
            onClose={handleClose}
            onConfirm={handleDeleteConfirm}
        />
    );
};
