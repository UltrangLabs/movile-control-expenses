import type { ReactElement } from "react";

import { WindowsModal } from "src/shared/ui/components/windows-modal";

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
        <WindowsModal label={title} role="alertdialog" onClose={handleClose}>
            <h2 className="text-lg font-bold text-white">{title}</h2>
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
        </WindowsModal>
    );
};
