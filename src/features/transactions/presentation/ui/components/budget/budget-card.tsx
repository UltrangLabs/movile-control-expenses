import type { ReactElement } from "react";

import { sumAmounts } from "src/core/adapters/calculations/di/calculations.dependencies";
import { currencyFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import { FormPanel } from "src/shared/ui/components/form-panel";
import { ProgressRing } from "src/shared/ui/components/progress-ring";

import { useBudgetPanel } from "src/features/transactions/presentation/hooks/logic/budget/use-budget-panel.hook";
import { BudgetForm } from "src/features/transactions/presentation/ui/components/budget/budget-form";

const MAX_PERCENTAGE = 100;
const RING_SIZE = 180;

interface BudgetCardProps {
    readonly budget: number;
    readonly totalSpent: number;
}

export const BudgetCard = ({ budget, totalSpent }: BudgetCardProps): ReactElement => {
    const { isPanelOpen, handlePanelOpen, handlePanelClose } = useBudgetPanel();

    const hasBudget = budget > 0;
    const remaining = sumAmounts([budget, -totalSpent]);
    const percentage = hasBudget ? Math.min(MAX_PERCENTAGE, Math.round((totalSpent / budget) * MAX_PERCENTAGE)) : 0;

    const rows = [
        { label: "Presupuesto", amount: budget, className: "text-white" },
        { label: "Gastado", amount: totalSpent, className: "text-danger" },
        { label: "Restante", amount: remaining, className: remaining < 0 ? "text-danger" : "text-success" },
    ];

    return (
        <section className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface p-5">
            <div className="flex w-full items-center justify-between">
                <h2 className="text-sm font-semibold text-white">Presupuesto Mensual</h2>
                {hasBudget && (
                    <button
                        type="button"
                        onClick={handlePanelOpen}
                        aria-label="Cambiar presupuesto"
                        className="min-h-11 px-2 text-sm font-medium text-primary-light"
                    >
                        Cambiar
                    </button>
                )}
            </div>

            {hasBudget ? (
                <>
                    <ProgressRing percentage={percentage} size={RING_SIZE} />
                    <dl className="w-full space-y-2 text-xs">
                        {rows.map(({ label, amount, className }) => (
                            <div key={label} className="flex justify-between">
                                <dt className="text-foreground-muted">{label}</dt>
                                <dd className={className}>{currencyFormatHelper(amount)}</dd>
                            </div>
                        ))}
                    </dl>
                </>
            ) : (
                <>
                    <p className="text-center text-sm text-foreground-muted">
                        Define un presupuesto para saber cuánto te queda por gastar este mes.
                    </p>
                    <button
                        type="button"
                        onClick={handlePanelOpen}
                        className="min-h-12 w-full rounded-xl border border-border-strong text-sm font-semibold text-primary-light"
                    >
                        Definir presupuesto
                    </button>
                </>
            )}

            {isPanelOpen && (
                <FormPanel label="Presupuesto mensual" onClose={handlePanelClose}>
                    <BudgetForm currentBudget={budget} onClose={handlePanelClose} />
                </FormPanel>
            )}
        </section>
    );
};
