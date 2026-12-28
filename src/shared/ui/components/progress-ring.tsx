import type { ReactElement } from "react";

import { PROGRESS_RING, THEME_COLORS } from "src/shared/constants/theme.constant";
import { getProgressShares } from "src/shared/helpers/progress-shares.helper";

interface ProgressRingProps {
    /** It can be above 100. The excess is shown in black. */
    readonly percentage: number;
    readonly color: string;
    readonly label: string;
}

export const ProgressRing = ({ percentage, color, label }: ProgressRingProps): ReactElement => {
    const { size, strokeWidth, center, radius } = PROGRESS_RING;
    const { base, excess } = getProgressShares(percentage);
    const circle = { cx: center, cy: center, r: radius, fill: "none", strokeWidth, pathLength: 1 };

    return (
        <div role="img" aria-label={label} className="relative flex items-center justify-center">
            <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90" aria-hidden="true">
                <circle {...circle} stroke={THEME_COLORS.primaryHover} />
                <circle {...circle} stroke={color} strokeDasharray={`${base} 1`} />
                {excess > 0 && (
                    <circle {...circle} stroke={THEME_COLORS.black} strokeDasharray={`${excess} 1`} strokeDashoffset={-base} />
                )}
            </svg>
            <div aria-hidden="true" className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-4xl font-bold leading-none text-white">{percentage}%</span>
                <span className="mt-1 text-xs font-medium text-foreground-muted">Gastado</span>
            </div>
        </div>
    );
};
