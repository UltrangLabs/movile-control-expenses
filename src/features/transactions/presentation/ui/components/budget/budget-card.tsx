import type { ReactElement, ReactNode } from "react";

import { currencyFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import { FormPanel } from "src/shared/ui/components/form-panel";
import { ProgressRing } from "src/shared/ui/components/progress-ring";

import { calculateBudgetProgress } from "src/features/transactions/core/domain/helpers/budget-progress.helper";

import { BUDGET_STATUS_COLORS } from "src/features/transactions/presentation/constants/budget-status.constant";
import { getBudgetMessage } from "src/features/transactions/presentation/helpers/budget-message.helper";
import { useBudgetPanel } from "src/features/transactions/presentation/hooks/logic/budget/use-budget-panel.hook";
import { BudgetForm } from "src/features/transactions/presentation/ui/components/budget/budget-form";

interface BudgetCardProps {
    readonly budget: number;
    readonly totalSpent: number;
    /** Notices below the progress. */
    readonly children?: ReactNode;
}

export const BudgetCard = ({ budget, totalSpent, children }: BudgetCardProps): ReactElement => {
    const { isPanelOpen, handlePanelOpen, handlePanelClose } = useBudgetPanel();
    const progress = budget > 0 ? calculateBudgetProgress(totalSpent, budget) : null;

    return (
        <section className="flex flex-col items-center gap-4 rounded-2xl border border-border bg-surface p-5">
            <div className="flex w-full items-center justify-between">
                <h2 className="text-sm font-semibold text-white">Presupuesto Mensual</h2>
                {progress && (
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

            {progress ? (
                <>
                    <ProgressRing
                        percentage={progress.percentage}
                        color={BUDGET_STATUS_COLORS[progress.status]}
                        label={`${progress.percentage}% del presupuesto gastado`}
                    />
                    <p className="text-center text-sm font-semibold text-white">{getBudgetMessage(progress)}</p>
                    <dl className="w-full space-y-2 text-sm">
                        <div className="flex justify-between">
                            <dt className="text-foreground-muted">Presupuesto</dt>
                            <dd className="text-white">{currencyFormatHelper(budget)}</dd>
                        </div>
                        <div className="flex justify-between">
                            <dt className="text-foreground-muted">Gastado</dt>
                            <dd className="text-white">{currencyFormatHelper(totalSpent)}</dd>
                        </div>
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

            {children}

            {isPanelOpen && (
                <FormPanel label="Presupuesto mensual" onClose={handlePanelClose}>
                    <BudgetForm currentAmount={budget} onClose={handlePanelClose} />
                </FormPanel>
            )}
        </section>
    );
};
