export const BUDGET_STATUS = {
    NORMAL: "normal",
    NEAR: "near",
    EXCEEDED: "exceeded",
} as const;

export type BudgetStatus = (typeof BUDGET_STATUS)[keyof typeof BUDGET_STATUS];
