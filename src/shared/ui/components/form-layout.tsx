import type { ReactElement, ReactNode, SyntheticEvent } from "react";
import { X } from "lucide-react";

import { ICON_SIZES } from "src/shared/constants/theme.constant";

interface FormLayoutProps {
    readonly title: string;
    readonly submitLabel: string;
    readonly isPending: boolean;
    readonly errorMessage: string;
    readonly children: ReactNode;
    readonly onSubmit: (event: SyntheticEvent) => void;
    readonly onClose: () => void;
}

/** Title, close button, error and submit button shared by the forms shown in a FormPanel. */
export const FormLayout = (props: FormLayoutProps): ReactElement => {
    const { title, submitLabel, isPending, errorMessage, children } = props;
    const { onSubmit: handleSubmit, onClose: handleClose } = props;

    return (
        <form onSubmit={handleSubmit} className="flex min-h-full flex-col gap-5 px-5 pb-8 pt-10">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">{title}</h2>
                <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Cerrar"
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                >
                    <X size={ICON_SIZES.large} />
                </button>
            </div>

            {children}

            <div className="mt-auto">
                {errorMessage && (
                    <p role="alert" className="mb-3 text-center text-sm text-danger">
                        {errorMessage}
                    </p>
                )}
                <button
                    type="submit"
                    disabled={isPending}
                    className="w-full rounded-2xl bg-primary py-4 text-base font-bold text-white disabled:opacity-50"
                >
                    {isPending ? "Guardando..." : submitLabel}
                </button>
            </div>
        </form>
    );
};
