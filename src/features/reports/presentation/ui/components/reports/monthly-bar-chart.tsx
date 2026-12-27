import type { ReactElement } from "react";

import { currencyFormatHelper, monthFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import type { MonthlyExpenseEntity } from "src/features/reports/core/domain/entities/monthly-expense.entity";

const FULL_PERCENTAGE = 100;

interface MonthlyBarChartProps {
    readonly year: number;
    readonly expenses: MonthlyExpenseEntity[];
    readonly selectedMonth: number;
    readonly onSelect: (month: number) => void;
}

/** Each bar is also the button that chooses the month, so the whole column can be tapped. */
export const MonthlyBarChart = (props: MonthlyBarChartProps): ReactElement => {
    const { year, expenses, selectedMonth, onSelect } = props;
    const highestTotal = Math.max(...expenses.map(({ total }) => total));

    return (
        <div role="group" aria-label={`Gastos por mes de ${year}`} className="flex h-48 border-b border-border-strong">
            {expenses.map(({ month, total }) => {
                const isSelected = month === selectedMonth;
                const monthName = monthFormatHelper(new Date(year, month));
                const handleBarClick = (): void => onSelect(month);

                return (
                    <button
                        key={month}
                        type="button"
                        onClick={handleBarClick}
                        aria-label={`${monthName}: ${currencyFormatHelper(total)}`}
                        aria-pressed={isSelected}
                        className="flex h-full min-w-0 flex-1 flex-col px-[3px]"
                    >
                        <span
                            className={`py-1 text-center text-xs ${isSelected ? "font-bold text-white" : "text-foreground-muted"}`}
                        >
                            {monthName.charAt(0)}
                        </span>
                        <span className="flex w-full flex-1 items-end justify-center">
                            {total > 0 && (
                                <span
                                    className={`min-h-1 w-full max-w-6 rounded-t-[4px] transition-all ${isSelected ? "bg-foreground-secondary" : "bg-primary-light"}`}
                                    style={{ height: `${(total / highestTotal) * FULL_PERCENTAGE}%` }}
                                />
                            )}
                        </span>
                    </button>
                );
            })}
        </div>
    );
};
