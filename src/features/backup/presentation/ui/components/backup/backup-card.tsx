import type { ReactElement, ReactNode } from "react";
import { TriangleAlert } from "lucide-react";

import { ICON_SIZES } from "src/shared/constants/theme.constant";

interface BackupCardProps {
    readonly title: string;
    readonly description: string;
    readonly warning: string;
    readonly icon: ReactElement;
    readonly errorMessage: string;
    readonly successMessage: string;
    /** Action of the card. */
    readonly children: ReactNode;
}

export const BackupCard = (props: BackupCardProps): ReactElement => {
    const { title, description, warning, icon, errorMessage, successMessage, children } = props;

    return (
        <section aria-label={title} className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5">
            <div className="flex items-center gap-3">
                <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-primary-muted text-primary-light">
                    {icon}
                </span>
                <h3 className="font-bold text-white">{title}</h3>
            </div>
            <p className="text-sm text-foreground-secondary">{description}</p>
            <p className="flex gap-2 rounded-xl bg-surface-overlay p-3 text-sm text-foreground-secondary">
                <TriangleAlert size={ICON_SIZES.large} aria-hidden="true" className="flex-shrink-0 text-amber-400" />
                {warning}
            </p>
            {children}
            <p role="status" className="break-words text-center text-sm text-white empty:hidden">
                {successMessage}
            </p>
            <p role="alert" className="text-center text-sm font-medium text-white empty:hidden">
                {errorMessage}
            </p>
        </section>
    );
};
