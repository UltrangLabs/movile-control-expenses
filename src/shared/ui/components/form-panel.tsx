import type { ReactElement, ReactNode } from "react";
import { Dialog, DialogBackdrop, DialogPanel } from "@headlessui/react";

import { useBackHandler } from "src/shared/hooks/use-back-handler.hook";

interface FormPanelProps {
    readonly label: string;
    readonly children: ReactNode;
    readonly onClose: () => void;
}

/** Full screen on phones, side panel on tablets. */
export const FormPanel = (props: FormPanelProps): ReactElement => {
    const { label, children, onClose: handleClose } = props;

    useBackHandler(handleClose);

    return (
        <Dialog open onClose={handleClose} aria-label={label} className="relative z-50">
            <DialogBackdrop className="fixed inset-0 bg-black/50" />
            <DialogPanel className="fixed inset-y-0 right-0 flex w-full flex-col overflow-y-auto bg-background md:max-w-md">
                {children}
            </DialogPanel>
        </Dialog>
    );
};
