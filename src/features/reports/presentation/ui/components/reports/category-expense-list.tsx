import type { ReactElement } from "react";

import { currencyFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import type { CategoryReportItem } from "src/features/reports/presentation/hooks/logic/reports/use-category-report.hook";
import { CategoryIconImage } from "src/features/transactions/presentation/ui/components/category/category-icon-image";

const FULL_PERCENTAGE = 100;

const formatShare = (share: number): string => {
    const percentage = Math.round(share * FULL_PERCENTAGE);

    return percentage === 0 ? "<1%" : `${percentage}%`;
};

interface CategoryExpenseListProps {
    readonly items: CategoryReportItem[];
    readonly selectedId: string | null;
    readonly onSelect: (categoryId: string) => void;
}

export const CategoryExpenseList = ({ items, selectedId, onSelect }: CategoryExpenseListProps): ReactElement => {
    return (
        <ul className="flex-1">
            {items.map(({ id, name, icon, color, total, share }) => {
                const isSelected = id === selectedId;
                const handleItemClick = (): void => onSelect(id);

                return (
                    <li key={id}>
                        <button
                            type="button"
                            onClick={handleItemClick}
                            aria-pressed={isSelected}
                            className={`flex min-h-12 w-full items-center gap-3 rounded-xl px-2 text-left text-sm ${
                                isSelected ? "bg-surface" : ""
                            }`}
                        >
                            <span
                                aria-hidden="true"
                                className="h-3 w-3 flex-shrink-0 rounded-full"
                                style={{ background: color }}
                            />
                            <span className="flex w-6 flex-shrink-0 justify-center text-base">
                                <CategoryIconImage icon={icon} />
                            </span>
                            <span className="min-w-0 flex-1 truncate text-white">{name}</span>
                            <span className="tabular-nums text-white">{currencyFormatHelper(total)}</span>
                            <span className="w-10 text-right text-xs tabular-nums text-foreground-muted">
                                {formatShare(share)}
                            </span>
                        </button>
                    </li>
                );
            })}
        </ul>
    );
};
