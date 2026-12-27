import { type ReactElement, useState } from "react";

import { SubPageHeader } from "src/shared/ui/components/sub-page-header";

import { CategoryReport } from "src/features/reports/presentation/ui/components/reports/category-report";
import { MonthlyReport } from "src/features/reports/presentation/ui/components/reports/monthly-report";

export const ReportsView = (): ReactElement => {
    const [year, setYear] = useState(() => new Date().getFullYear());
    const [month, setMonth] = useState(() => new Date().getMonth());

    const handleYearChange = (newYear: number): void => setYear(newYear);
    const handleMonthSelect = (newMonth: number): void => setMonth(newMonth);

    return (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-4 pb-10 animate-slide-up md:p-8">
            <SubPageHeader title="Mis Reportes" />
            <MonthlyReport year={year} selectedMonth={month} onYearChange={handleYearChange} onMonthSelect={handleMonthSelect} />
            {/* The key clears the selected category when the period changes */}
            <CategoryReport key={`${year}-${month}`} year={year} month={month} />
        </div>
    );
};
