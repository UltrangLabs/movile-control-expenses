import type { ReactElement } from "react";

import { currencyFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import { ProgressBar } from "src/shared/ui/components/progress-bar";

import { BUDGET_STATUS_COLORS } from "src/features/transactions/presentation/constants/budget-status.constant";
import { getBudgetMessage } from "src/features/transactions/presentation/helpers/budget-message.helper";
import type { CategoryBudget } from "src/features/transactions/presentation/hooks/logic/budget/use-category-budgets.hook";
import { CategoryIconImage } from "src/features/transactions/presentation/ui/components/category/category-icon-image";

interface CategoryBudgetItemProps {
    readonly categoryBudget: CategoryBudget;
    readonly onEdit: (categoryId: string) => void;
}

export const CategoryBudgetItem = ({ categoryBudget, onEdit }: CategoryBudgetItemProps): ReactElement => {
    const { category, spent, progress } = categoryBudget;
    const handleClick = (): void => onEdit(category.id);

    return (
        <li>
            <button
                type="button"
                onClick={handleClick}
                className="flex w-full items-center gap-3 rounded-2xl border border-border bg-surface p-4 text-left text-sm"
            >
                <span
                    className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full text-xl"
                    style={{ background: `${category.color}40` }}
                >
                    <CategoryIconImage icon={category.icon} />
                </span>
                <span className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <span className="flex justify-between gap-2 font-semibold text-white">
                        <span className="truncate">{category.name}</span>
                        {progress && <span className="tabular-nums">{progress.percentage}%</span>}
                    </span>
                    {progress && <ProgressBar percentage={progress.percentage} color={BUDGET_STATUS_COLORS[progress.status]} />}
                    <span className="text-xs text-foreground-secondary">
                        {currencyFormatHelper(spent)}
                        {progress ? ` de ${currencyFormatHelper(progress.maximum)}` : " este mes"}
                    </span>
                    <span className={`text-xs ${progress ? "text-white" : "font-semibold text-primary-light"}`}>
                        {progress ? getBudgetMessage(progress) : "Definir máximo"}
                    </span>
                </span>
            </button>
        </li>
    );
};
