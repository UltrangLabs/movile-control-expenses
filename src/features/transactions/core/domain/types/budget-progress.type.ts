import type { BudgetStatus } from "src/features/transactions/core/domain/enums/budget-status.enum";

export interface BudgetProgress {
    spent: number;
    maximum: number;
    /** Never negative. When the maximum is exceeded, the difference is in `excess`. */
    remaining: number;
    excess: number;
    /** Whole number that goes above 100 when the maximum is exceeded. */
    percentage: number;
    status: BudgetStatus;
}
