import type { ReactElement, ReactNode } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft } from "lucide-react";

import { APP_PATHS } from "src/core/common/presentation/routes/routes";

import { ICON_SIZES } from "src/shared/constants/theme.constant";

interface SubPageHeaderProps {
    readonly title: string;
    /** Main action of the page, if it has one. */
    readonly children?: ReactNode;
}

/** Title and way back of the pages opened from "Más". */
export const SubPageHeader = ({ title, children }: SubPageHeaderProps): ReactElement => {
    return (
        <div className="flex items-center gap-1">
            <Link
                to={APP_PATHS.MORE}
                aria-label="Volver a Más"
                className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-foreground-secondary"
            >
                <ChevronLeft size={ICON_SIZES.huge} />
            </Link>
            <h2 className="flex-1 text-base font-bold text-white">{title}</h2>
            {children}
        </div>
    );
};
