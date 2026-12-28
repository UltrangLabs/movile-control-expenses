import { currencyFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import { BUDGET_STATUS } from "src/features/transactions/core/domain/enums/budget-status.enum";
import type { BudgetProgress } from "src/features/transactions/core/domain/types/budget-progress.type";

const FULL_PERCENTAGE = 100;

/** Says the state in words, so it does not depend on the color. */
export const getBudgetMessage = ({ status, remaining, excess, percentage }: BudgetProgress): string => {
    if (status === BUDGET_STATUS.EXCEEDED) {
        return `Te pasaste ${currencyFormatHelper(excess)} (${percentage - FULL_PERCENTAGE}% de más)`;
    }

    if (remaining === 0) {
        return "Llegaste al máximo";
    }

    const remainingLabel = `Te quedan ${currencyFormatHelper(remaining)}`;

    return status === BUDGET_STATUS.NEAR ? `Cerca del máximo. ${remainingLabel}` : remainingLabel;
};
