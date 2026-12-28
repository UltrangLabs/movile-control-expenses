import { sumAmounts, toCents } from "src/core/adapters/calculations/domain/helpers/money.helper";

import { BUDGET_STATUS, type BudgetStatus } from "src/features/transactions/core/domain/enums/budget-status.enum";
import type { BudgetProgress } from "src/features/transactions/core/domain/types/budget-progress.type";

const FULL_PERCENTAGE = 100;
const NEAR_PERCENTAGE = 80;

const getStatus = (exactPercentage: number): BudgetStatus => {
    if (exactPercentage > FULL_PERCENTAGE) {
        return BUDGET_STATUS.EXCEEDED;
    }

    return exactPercentage >= NEAR_PERCENTAGE ? BUDGET_STATUS.NEAR : BUDGET_STATUS.NORMAL;
};

/** The maximum must be greater than zero. */
export const calculateBudgetProgress = (spent: number, maximum: number): BudgetProgress => {
    // With whole cents, the division is exact at 80% and 100%
    const exactPercentage = (toCents(spent) * FULL_PERCENTAGE) / toCents(maximum);
    const status = getStatus(exactPercentage);
    const isExceeded = status === BUDGET_STATUS.EXCEEDED;
    const difference = sumAmounts([maximum, -spent]);

    return {
        spent,
        maximum,
        remaining: isExceeded ? 0 : difference,
        excess: isExceeded ? -difference : 0,
        // 100% is only shown when it is exactly reached: 99.6% is 99%, and 100.1% is 101%
        percentage: isExceeded ? Math.ceil(exactPercentage) : Math.floor(exactPercentage),
        status,
    };
};
