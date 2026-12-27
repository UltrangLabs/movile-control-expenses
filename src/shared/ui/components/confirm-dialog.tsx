import type { ReactElement, ReactNode } from "react";

import { WindowsModal } from "src/shared/ui/components/windows-modal";

interface ConfirmDialogProps {
    readonly title: string;
    readonly description: string;
    readonly confirmLabel: string;
    readonly isPending: boolean;
    /** Use it when the children still need an answer. */
    readonly isConfirmDisabled?: boolean;
    readonly children?: ReactNode;
    readonly onClose: () => void;
    /** When it is missing, the action is not allowed and the dialog only informs. */
    readonly onConfirm?: () => void;
}

export const ConfirmDialog = (props: ConfirmDialogProps): ReactElement => {
    const { title, description, confirmLabel, isPending, isConfirmDisabled = false, children } = props;
    const { onClose: handleClose, onConfirm: handleConfirm } = props;

    return (
        <WindowsModal label={title} role="alertdialog" onClose={handleClose}>
            <h2 className="text-lg font-bold text-white">{title}</h2>
            <p className="mt-2 text-sm text-foreground-secondary">{description}</p>
            {children}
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
                        disabled={isPending || isConfirmDisabled}
                        className="min-h-12 flex-1 rounded-xl bg-danger text-sm font-semibold text-white disabled:opacity-50"
                    >
                        {confirmLabel}
                    </button>
                )}
            </div>
        </WindowsModal>
    );
};
