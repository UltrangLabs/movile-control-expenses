import type { ReactElement } from "react";
import { Link } from "react-router-dom";

import { sumAmounts } from "src/core/adapters/calculations/di/calculations.dependencies";
import { currencyFormatHelper, monthFormatHelper } from "src/core/adapters/format/di/format.dependencies";
import { APP_PATHS } from "src/core/common/presentation/routes/routes";

interface MonthSummaryProps {
    readonly totalNet: number;
    readonly income: number;
    readonly spent: number;
}

export const MonthSummary = ({ totalNet, income, spent }: MonthSummaryProps): ReactElement => {
    const saved = sumAmounts([income, -spent]);

    const rows = [
        { label: "Ingresos", amount: income },
        { label: "Gastos", amount: spent },
        { label: saved < 0 ? "Gastaste de más" : "Ahorro", amount: Math.abs(saved) },
    ];

    return (
        <section className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5">
            <div>
                <h3 className="text-sm text-foreground-muted">Patrimonio Total</h3>
                <p className="text-2xl font-bold text-white">{currencyFormatHelper(totalNet)}</p>
            </div>
            <div>
                <h3 className="text-sm font-semibold text-white">{monthFormatHelper(new Date())}</h3>
                <dl className="mt-2 space-y-2 text-sm">
                    {rows.map(({ label, amount }) => (
                        <div key={label} className="flex justify-between">
                            <dt className="text-foreground-muted">{label}</dt>
                            <dd className="tabular-nums text-white">{currencyFormatHelper(amount)}</dd>
                        </div>
                    ))}
                </dl>
            </div>
            <Link
                to={APP_PATHS.TRANSACTIONS}
                className="flex min-h-12 items-center justify-center rounded-xl border border-border-strong text-sm font-semibold text-primary-light"
            >
                Ver todo el historial
            </Link>
        </section>
    );
};
