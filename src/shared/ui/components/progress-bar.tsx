import type { ReactElement } from "react";

import { THEME_COLORS } from "src/shared/constants/theme.constant";
import { getProgressShares } from "src/shared/helpers/progress-shares.helper";

const FULL_WIDTH = 100;

interface ProgressBarProps {
    /** It can be above 100. The excess is shown in black. */
    readonly percentage: number;
    readonly color: string;
}

/** Only decorative: the values must also be written next to it. */
export const ProgressBar = ({ percentage, color }: ProgressBarProps): ReactElement => {
    const { base, excess } = getProgressShares(percentage);

    return (
        <span aria-hidden="true" className="flex h-2.5 w-full overflow-hidden rounded-full bg-surface-overlay">
            <span style={{ width: `${base * FULL_WIDTH}%`, background: color }} />
            <span style={{ width: `${excess * FULL_WIDTH}%`, background: THEME_COLORS.black }} />
        </span>
    );
};
