import type { ReactElement, ReactNode } from "react";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";

import { useBackHandler } from "src/shared/hooks/use-back-handler.hook";

interface WindowsModalProps {
    /** Name of the window for assistive technology. */
    readonly label: string;
    readonly children: ReactNode;
    readonly onClose: () => void;
    /** Use "alertdialog" when the user must answer before continuing. */
    readonly role?: "dialog" | "alertdialog";
}

/** Centered window for short content, such as confirmations and notices. For forms, use FormPanel. */
export const WindowsModal = (props: WindowsModalProps): ReactElement => {
    const { label, children, onClose: handleClose, role = "dialog" } = props;

    useBackHandler(handleClose);

    return (
        <Dialog open onClose={handleClose} role={role} aria-label={label} className="relative z-50">
            <DialogBackdrop className="fixed inset-0 bg-black/50 animate-in fade-in" />
            <div className="fixed inset-0 overflow-y-auto">
                <div className="flex min-h-full items-center justify-center p-4">
                    <DialogPanel className="w-full max-w-sm rounded-2xl bg-surface p-5 shadow-xl animate-in fade-in zoom-in-95">
                        {children}
                    </DialogPanel>
                </div>
            </div>
        </Dialog>
    );
};
