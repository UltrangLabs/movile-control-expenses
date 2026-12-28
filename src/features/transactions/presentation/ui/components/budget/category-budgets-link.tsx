import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

import { APP_PATHS } from "src/core/common/presentation/routes/routes";

import { ICON_SIZES } from "src/shared/constants/theme.constant";

import { useCategoryBudgets } from "src/features/transactions/presentation/hooks/logic/budget/use-category-budgets.hook";

const formatCount = (count: number): string => (count === 1 ? "1 categoría" : `${count} categorías`);

/** Way to the budgets page. It says if any category needs attention. */
export const CategoryBudgetsLink = (): ReactElement => {
    const { nearCount, exceededCount } = useCategoryBudgets();

    const notices = [
        exceededCount > 0 && `${formatCount(exceededCount)} por encima del máximo`,
        nearCount > 0 && `${formatCount(nearCount)} cerca del máximo`,
    ].filter(Boolean);

    return (
        <Link
            to={APP_PATHS.BUDGETS}
            className="flex min-h-12 w-full items-center justify-between gap-2 rounded-xl bg-surface-overlay px-3 py-2 text-sm text-white"
        >
            {notices.length > 0 ? notices.join(" y ") : "Ver presupuestos por categoría"}
            <ChevronRight size={ICON_SIZES.small} aria-hidden="true" className="flex-shrink-0 text-primary-light" />
        </Link>
    );
};
