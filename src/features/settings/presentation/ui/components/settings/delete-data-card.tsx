import { type ReactElement, useState } from "react";

import { getErrorMessage } from "src/shared/helpers/error-message.helper";
import { ConfirmDialog } from "src/shared/ui/components/confirm-dialog";

import { useDeleteData } from "src/features/backup/presentation/hooks/use-cases/backup/delete-data.hook";

export const DeleteDataCard = (): ReactElement => {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    const [isUnderstood, setIsUnderstood] = useState(false);

    const handleDialogOpen = (): void => {
        setIsUnderstood(false);
        setIsDialogOpen(true);
    };
    const handleDialogClose = (): void => setIsDialogOpen(false);
    const handleUnderstoodChange = (): void => setIsUnderstood(!isUnderstood);

    const { executeMutation, isPending, isSuccessful, errorDetails } = useDeleteData({ onSuccess: handleDialogClose });
    const handleConfirm = (): void => executeMutation();

    return (
        <section className="flex flex-col gap-3 rounded-2xl border border-border bg-surface p-5">
            <h3 className="font-bold text-white">Borrar mis datos</h3>
            <p className="text-sm text-foreground-secondary">
                Elimina tus cuentas, transacciones, categorías y presupuestos para empezar de cero. Si quieres conservarlos, crea
                antes un respaldo.
            </p>
            {isSuccessful && (
                <p role="status" className="text-sm font-semibold text-white">
                    Tus datos se borraron.
                </p>
            )}
            <button
                type="button"
                onClick={handleDialogOpen}
                className="min-h-12 rounded-xl border border-danger text-sm font-semibold text-white"
            >
                Borrar todos mis datos
            </button>
            {isDialogOpen && (
                <ConfirmDialog
                    title="¿Borrar todos tus datos?"
                    description="Se eliminarán tus cuentas, transacciones, categorías y presupuestos de este dispositivo. Tu moneda, la opción de seguridad y los respaldos que hayas creado se conservan."
                    confirmLabel="Borrar todo"
                    isPending={isPending}
                    isConfirmDisabled={!isUnderstood}
                    onClose={handleDialogClose}
                    onConfirm={handleConfirm}
                >
                    <label className="mt-4 flex min-h-12 items-center gap-3 text-sm text-white">
                        <input
                            type="checkbox"
                            checked={isUnderstood}
                            onChange={handleUnderstoodChange}
                            className="h-5 w-5 flex-shrink-0 accent-primary-light"
                        />
                        Entiendo que no se pueden recuperar sin un respaldo
                    </label>
                    {errorDetails && (
                        <p role="alert" className="mt-3 text-sm font-medium text-white">
                            {getErrorMessage(errorDetails)}
                        </p>
                    )}
                </ConfirmDialog>
            )}
        </section>
    );
};
