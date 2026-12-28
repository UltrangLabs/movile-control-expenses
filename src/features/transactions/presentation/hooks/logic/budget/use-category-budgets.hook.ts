import { calculateMonthlyExpenses, sumAmounts } from "src/core/adapters/calculations/di/calculations.dependencies";

import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import { BUDGET_STATUS, type BudgetStatus } from "src/features/transactions/core/domain/enums/budget-status.enum";
import { calculateBudgetProgress } from "src/features/transactions/core/domain/helpers/budget-progress.helper";
import type { BudgetProgress } from "src/features/transactions/core/domain/types/budget-progress.type";

import { useGetCategories } from "src/features/transactions/presentation/hooks/use-cases/categories/get-categories.hook";
import { useGetTransactions } from "src/features/transactions/presentation/hooks/use-cases/transactions/get-transactions.hook";

export interface CategoryBudget {
    readonly category: CategoryEntity;
    readonly spent: number;
    /** Null when the category has no maximum. */
    readonly progress: BudgetProgress | null;
}

export interface UseCategoryBudgetsReturn {
    /** The ones closest to their maximum go first, and the ones without it go last. */
    categoryBudgets: CategoryBudget[];
    totalLimits: number;
    nearCount: number;
    exceededCount: number;
}

const getUsedShare = ({ progress }: CategoryBudget): number => (progress ? progress.spent / progress.maximum : -1);

export const useCategoryBudgets = (): UseCategoryBudgetsReturn => {
    const { data: categories = [] } = useGetCategories();
    const { data: transactions = [] } = useGetTransactions();

    const categoryBudgets = categories.map((category) => {
        const spent = calculateMonthlyExpenses(transactions.filter(({ categoryId }) => categoryId === category.id));
        const progress = category.monthlyLimit ? calculateBudgetProgress(spent, category.monthlyLimit) : null;

        return { category, spent, progress };
    });

    const countByStatus = (status: BudgetStatus): number => {
        return categoryBudgets.filter(({ progress }) => progress?.status === status).length;
    };

    return {
        categoryBudgets: categoryBudgets.toSorted((first, second) => getUsedShare(second) - getUsedShare(first)),
        totalLimits: sumAmounts(categories.map(({ monthlyLimit }) => monthlyLimit ?? 0)),
        nearCount: countByStatus(BUDGET_STATUS.NEAR),
        exceededCount: countByStatus(BUDGET_STATUS.EXCEEDED),
    };
};
