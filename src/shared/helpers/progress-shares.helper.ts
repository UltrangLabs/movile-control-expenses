const FULL_PERCENTAGE = 100;

export interface ProgressShares {
    /** Part of the chart inside the maximum, from 0 to 1. */
    readonly base: number;
    /** Part of the chart above the maximum, from 0 to 1. */
    readonly excess: number;
}

/** Above 100%, the whole chart is what was spent: 120% is 100 parts inside the maximum and 20 above it. */
export const getProgressShares = (percentage: number): ProgressShares => {
    if (percentage <= FULL_PERCENTAGE) {
        return { base: Math.max(0, percentage) / FULL_PERCENTAGE, excess: 0 };
    }

    const base = FULL_PERCENTAGE / percentage;

    return { base, excess: 1 - base };
};
