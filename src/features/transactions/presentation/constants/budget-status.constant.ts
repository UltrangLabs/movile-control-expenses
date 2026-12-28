import { THEME_COLORS } from "src/shared/constants/theme.constant";

import { BUDGET_STATUS, type BudgetStatus } from "src/features/transactions/core/domain/enums/budget-status.enum";

export const BUDGET_STATUS_COLORS: Record<BudgetStatus, string> = {
    [BUDGET_STATUS.NORMAL]: THEME_COLORS.primaryLight,
    [BUDGET_STATUS.NEAR]: THEME_COLORS.warning,
    [BUDGET_STATUS.EXCEEDED]: THEME_COLORS.danger,
};
