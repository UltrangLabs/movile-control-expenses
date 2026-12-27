import { type ReactElement, useState } from "react";

import { monthFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import { useCategoryReport } from "src/features/reports/presentation/hooks/logic/reports/use-category-report.hook";
import { CategoryDonutChart } from "src/features/reports/presentation/ui/components/reports/category-donut-chart";
import { CategoryExpenseList } from "src/features/reports/presentation/ui/components/reports/category-expense-list";
import { ReportMessage } from "src/features/reports/presentation/ui/components/reports/report-message";

interface CategoryReportProps {
    readonly year: number;
    readonly month: number;
}

export const CategoryReport = ({ year, month }: CategoryReportProps): ReactElement => {
    const { items, total, isLoading } = useCategoryReport(year, month);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    // Tapping the selected category again goes back to the total
    const handleCategorySelect = (id: string): void => setSelectedId((currentId) => (currentId === id ? null : id));

    const renderChart = (): ReactElement => {
        if (isLoading) {
            return <ReportMessage>Cargando...</ReportMessage>;
        }

        if (items.length === 0) {
            return <ReportMessage>No hay gastos registrados en este mes.</ReportMessage>;
        }

        return (
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
                <div className="md:w-44">
                    <CategoryDonutChart items={items} total={total} selectedId={selectedId} onSelect={handleCategorySelect} />
                </div>
                <CategoryExpenseList items={items} selectedId={selectedId} onSelect={handleCategorySelect} />
            </div>
        );
    };

    return (
        <section aria-label="Gastos por categoría" className="rounded-2xl border border-border bg-surface-overlay p-4">
            <h3 className="text-xs text-foreground-muted">Gastos por categoría</h3>
            <p aria-live="polite" className="mb-4 text-lg font-bold text-white">
                {monthFormatHelper(new Date(year, month))}
            </p>
            {renderChart()}
        </section>
    );
};
