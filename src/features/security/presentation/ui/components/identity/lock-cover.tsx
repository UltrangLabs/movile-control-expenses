import { type ReactElement, type ReactNode, type SyntheticEvent, useEffect, useRef } from "react";
import { createPortal } from "react-dom";

interface LockCoverProps {
    readonly children: ReactNode;
}

/** A native modal window covers everything, even other open windows, and leaves them without interaction. */
export const LockCover = ({ children }: LockCoverProps): ReactElement => {
    const dialogRef = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = dialogRef.current;
        dialog?.showModal();

        return (): void => dialog?.close();
    }, []);

    const handleCancel = (event: SyntheticEvent): void => event.preventDefault();

    // The browser can force it to close with a keyboard
    const handleClose = (): void => {
        if (dialogRef.current?.isConnected) {
            dialogRef.current.showModal();
        }
    };

    return createPortal(
        <dialog
            ref={dialogRef}
            aria-label="PocketCap bloqueada"
            onCancel={handleCancel}
            onClose={handleClose}
            className="m-0 h-dvh max-h-none w-screen max-w-none bg-background p-6 text-white backdrop:bg-background"
        >
            {children}
        </dialog>,
        document.body,
    );
};
