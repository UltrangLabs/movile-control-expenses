import type { ReactElement } from "react";

interface ReportMessageProps {
    readonly children: string;
}

/** Takes the place of a chart while it loads or when it has no data. */
export const ReportMessage = ({ children }: ReportMessageProps): ReactElement => {
    return (
        <p role="status" className="flex min-h-40 items-center justify-center text-center text-sm text-foreground-muted">
            {children}
        </p>
    );
};
