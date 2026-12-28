import type { ReactElement } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { sumAmounts } from "src/core/adapters/calculations/di/calculations.dependencies";
import { currencyFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import { ICON_SIZES } from "src/shared/constants/theme.constant";

import { useGetMonthlyExpenses } from "src/features/reports/presentation/hooks/use-cases/reports/get-monthly-expenses.hook";
import { MonthlyBarChart } from "src/features/reports/presentation/ui/components/reports/monthly-bar-chart";
import { MonthlyValuesTable } from "src/features/reports/presentation/ui/components/reports/monthly-values-table";
import { ReportMessage } from "src/features/reports/presentation/ui/components/reports/report-message";

const YEAR_BUTTON_CLASS_NAME = "flex h-11 w-11 items-center justify-center rounded-full text-primary-light";

interface MonthlyReportProps {
    readonly year: number;
    readonly selectedMonth: number;
    readonly onYearChange: (year: number) => void;
    readonly onMonthSelect: (month: number) => void;
}

export const MonthlyReport = (props: MonthlyReportProps): ReactElement => {
    const { year, selectedMonth, onYearChange, onMonthSelect: handleMonthSelect } = props;
    const { data: expenses = [], isLoading } = useGetMonthlyExpenses(year);
    const total = sumAmounts(expenses.map((expense) => expense.total));

    const handlePreviousClick = (): void => onYearChange(year - 1);
    const handleNextClick = (): void => onYearChange(year + 1);

    const renderChart = (): ReactElement => {
        if (isLoading) {
            return <ReportMessage>Cargando...</ReportMessage>;
        }

        if (total === 0) {
            return <ReportMessage>{`No hay gastos registrados en ${year}.`}</ReportMessage>;
        }

        return (
            <>
                <MonthlyBarChart year={year} expenses={expenses} selectedMonth={selectedMonth} onSelect={handleMonthSelect} />
                <MonthlyValuesTable year={year} expenses={expenses} />
            </>
        );
    };

    return (
        <section aria-label="Gastos por mes" className="rounded-2xl border border-border bg-surface p-4">
            <div className="mb-2 flex items-center">
                <div className="flex-1">
                    <h3 className="text-xs text-foreground-muted">Gastado en el año</h3>
                    <p className="text-2xl font-bold text-white">{currencyFormatHelper(total)}</p>
                </div>
                <button type="button" onClick={handlePreviousClick} aria-label="Año anterior" className={YEAR_BUTTON_CLASS_NAME}>
                    <ChevronLeft size={ICON_SIZES.large} />
                </button>
                <span aria-live="polite" className="font-semibold tabular-nums text-white">
                    {year}
                </span>
                <button type="button" onClick={handleNextClick} aria-label="Año siguiente" className={YEAR_BUTTON_CLASS_NAME}>
                    <ChevronRight size={ICON_SIZES.large} />
                </button>
            </div>
            {renderChart()}
        </section>
    );
};
