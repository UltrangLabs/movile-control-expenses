import type { ReactElement } from "react";

import { currencyFormatHelper, monthFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import type { MonthlyExpenseEntity } from "src/features/reports/core/domain/entities/monthly-expense.entity";

interface MonthlyValuesTableProps {
    readonly year: number;
    readonly expenses: MonthlyExpenseEntity[];
}

export const MonthlyValuesTable = ({ year, expenses }: MonthlyValuesTableProps): ReactElement => {
    return (
        <details className="mt-2">
            <summary className="flex min-h-11 cursor-pointer items-center text-sm font-medium text-primary-light">
                Ver valores de cada mes
            </summary>
            <table className="w-full text-sm">
                <caption className="sr-only">Gastos por mes de {year}</caption>
                <tbody>
                    {expenses.map(({ month, total }) => (
                        <tr key={month} className="border-t border-border">
                            <th scope="row" className="py-2 text-left font-normal text-foreground-secondary">
                                {monthFormatHelper(new Date(year, month))}
                            </th>
                            <td className="py-2 text-right tabular-nums text-white">{currencyFormatHelper(total)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </details>
    );
};
