import { distributeUnits, sumAmounts } from "src/core/adapters/calculations/di/calculations.dependencies";

import { CATEGORY_COLOR } from "src/features/transactions/core/domain/enums/category-color.enum";
import { CATEGORY_ICON, type CategoryIcon } from "src/features/transactions/core/domain/enums/category-icon.enum";

import { useGetCategoryExpenses } from "src/features/reports/presentation/hooks/use-cases/reports/get-category-expenses.hook";
import { useGetCategories } from "src/features/transactions/presentation/hooks/use-cases/categories/get-categories.hook";

const FULL_PERCENTAGE = 100;

export interface CategoryReportItem {
    readonly id: string;
    readonly name: string;
    readonly icon: CategoryIcon;
    readonly color: string;
    readonly total: number;
    /** Part of the month, from 0 to 1. */
    readonly share: number;
    /** The percentages of the list always add up to 100. */
    readonly percentage: number;
}

export interface UseCategoryReportReturn {
    items: CategoryReportItem[];
    total: number;
    isLoading: boolean;
}

export const useCategoryReport = (year: number, month: number): UseCategoryReportReturn => {
    const { data: expenses = [], isLoading: isLoadingExpenses } = useGetCategoryExpenses(year, month);
    const { data: categories = [], isLoading: isLoadingCategories } = useGetCategories();

    const total = sumAmounts(expenses.map((expense) => expense.total));

    const percentages = distributeUnits(
        FULL_PERCENTAGE,
        expenses.map((expense) => expense.total),
    );

    const items = expenses.map((expense, index) => {
        const category = categories.find(({ id }) => id === expense.categoryId);

        return {
            id: expense.categoryId,
            name: category?.name ?? "Sin categoría",
            icon: category?.icon ?? CATEGORY_ICON.OTHER,
            color: category?.color ?? CATEGORY_COLOR.GRAY,
            total: expense.total,
            share: expense.total / total,
            percentage: percentages[index],
        };
    });

    return { items, total, isLoading: isLoadingExpenses || isLoadingCategories };
};
