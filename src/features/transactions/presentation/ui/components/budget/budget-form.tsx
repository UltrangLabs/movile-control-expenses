import type { ReactElement } from "react";
import { X } from "lucide-react";

import { ICON_SIZES } from "src/shared/constants/theme.constant";

import { useBudgetForm } from "src/features/transactions/presentation/hooks/forms/budget/use-budget-form.hook";

interface BudgetFormProps {
    readonly currentBudget: number;
    readonly onClose: () => void;
}

export const BudgetForm = ({ currentBudget, onClose: handleClose }: BudgetFormProps): ReactElement => {
    const { amount, isPending, errorMessage, handleAmountChange, handleFormSubmit } = useBudgetForm({
        currentBudget,
        onClose: handleClose,
    });

    return (
        <form onSubmit={handleFormSubmit} className="flex min-h-full flex-col gap-5 px-5 pb-8 pt-10">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">Presupuesto Mensual</h2>
                <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Cerrar"
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                >
                    <X size={ICON_SIZES.large} />
                </button>
            </div>

            <div>
                <label htmlFor="budget-amount" className="mb-2 block text-xs font-medium text-foreground-muted">
                    ¿Cuánto quieres gastar como máximo al mes?
                </label>
                <input
                    id="budget-amount"
                    type="text"
                    inputMode="decimal"
                    value={amount}
                    onChange={handleAmountChange}
                    placeholder="0.00"
                    autoComplete="off"
                    className="w-full rounded-2xl border border-border-strong bg-surface p-4 text-base text-white outline-none placeholder:text-foreground-muted focus:border-primary-light"
                />
            </div>

            <div className="mt-auto">
                {errorMessage && (
                    <p role="alert" className="mb-3 text-center text-sm text-danger">
                        {errorMessage}
                    </p>
                )}
                <button
                    type="submit"
                    disabled={isPending}
                    className="w-full rounded-2xl bg-primary py-4 text-base font-bold text-white disabled:opacity-50"
                >
                    {isPending ? "Guardando..." : "Guardar Presupuesto"}
                </button>
            </div>
        </form>
    );
};
