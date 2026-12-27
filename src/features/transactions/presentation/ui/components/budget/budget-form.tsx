import type { ReactElement } from "react";

import { FormLayout } from "src/shared/ui/components/form-layout";
import { TextField } from "src/shared/ui/components/text-field";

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
        <FormLayout
            title="Presupuesto Mensual"
            submitLabel="Guardar Presupuesto"
            isPending={isPending}
            errorMessage={errorMessage}
            onSubmit={handleFormSubmit}
            onClose={handleClose}
        >
            <TextField
                id="budget-amount"
                label="¿Cuánto quieres gastar como máximo al mes?"
                value={amount}
                placeholder="0.00"
                inputMode="decimal"
                onChange={handleAmountChange}
            />
        </FormLayout>
    );
};
