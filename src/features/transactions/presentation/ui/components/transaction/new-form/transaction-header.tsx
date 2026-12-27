import { useContext, useState } from "react";
import { Trash2, X } from "lucide-react";

import { ICON_SIZES } from "src/shared/constants/theme.constant";

import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";

import { TransactionFormContext } from "src/features/transactions/presentation/context/transaction-form.context";
import { DeleteTransactionDialog } from "src/features/transactions/presentation/ui/components/transaction/delete-transaction-dialog";

const ACTION_CLASS_NAME = "flex h-11 w-11 items-center justify-center rounded-full";

export function TransactionHeader() {
    const { state, transaction, onClose: handleCloseClick } = useContext(TransactionFormContext);
    const [isDeleteOpen, setIsDeleteOpen] = useState(false);

    const action = transaction ? "Editar" : "Nuevo";
    const typeLabel = state.txType === TRANSACTION_TYPE.EXPENSE ? "Gasto" : "Ingreso";

    const handleDeleteOpen = (): void => setIsDeleteOpen(true);
    const handleDeleteClose = (): void => setIsDeleteOpen(false);

    return (
        <div className="flex items-center gap-1 px-5 pb-4 pt-10">
            <h2 className="flex-1 text-lg font-bold text-white">{`${action} ${typeLabel}`}</h2>
            {transaction && (
                <button
                    type="button"
                    onClick={handleDeleteOpen}
                    aria-label="Eliminar transacción"
                    className={`${ACTION_CLASS_NAME} text-danger`}
                >
                    <Trash2 size={ICON_SIZES.large} />
                </button>
            )}
            <button
                type="button"
                onClick={handleCloseClick}
                aria-label="Cerrar"
                className={`${ACTION_CLASS_NAME} text-foreground-secondary`}
            >
                <X size={ICON_SIZES.large} />
            </button>

            {transaction && isDeleteOpen && (
                <DeleteTransactionDialog transaction={transaction} onClose={handleDeleteClose} onDelete={handleCloseClick} />
            )}
        </div>
    );
}
