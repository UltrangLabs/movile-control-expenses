import type { ReactElement } from "react";
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from "@headlessui/react";

interface ConfirmDialogProps {
    readonly title: string;
    readonly description: string;
    readonly confirmLabel: string;
    readonly isPending: boolean;
    readonly onClose: () => void;
    /** When it is missing, the action is not allowed and the dialog only informs. */
    readonly onConfirm?: () => void;
}

export const ConfirmDialog = (props: ConfirmDialogProps): ReactElement => {
    const { title, description, confirmLabel, isPending, onClose: handleClose, onConfirm: handleConfirm } = props;

    return (
        <Dialog open onClose={handleClose} role="alertdialog" className="relative z-50">
            <DialogBackdrop className="fixed inset-0 bg-black/50" />
            <DialogPanel className="fixed inset-x-4 top-1/2 mx-auto max-w-sm -translate-y-1/2 rounded-2xl bg-surface p-5 shadow-xl">
                <DialogTitle className="text-lg font-bold text-white">{title}</DialogTitle>
                <p className="mt-2 text-sm text-foreground-secondary">{description}</p>
                <div className="mt-5 flex gap-3">
                    <button
                        type="button"
                        onClick={handleClose}
                        className="min-h-12 flex-1 rounded-xl border border-border-strong text-sm font-semibold text-white"
                    >
                        {handleConfirm ? "Cancelar" : "Entendido"}
                    </button>
                    {handleConfirm && (
                        <button
                            type="button"
                            onClick={handleConfirm}
                            disabled={isPending}
                            className="min-h-12 flex-1 rounded-xl bg-danger text-sm font-semibold text-white disabled:opacity-50"
                        >
                            {confirmLabel}
                        </button>
                    )}
                </div>
            </DialogPanel>
        </Dialog>
    );
};
