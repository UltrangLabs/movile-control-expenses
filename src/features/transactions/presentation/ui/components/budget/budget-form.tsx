import { type ReactElement, useState } from "react";

import { ConfirmDialog } from "src/shared/ui/components/confirm-dialog";
import { FormLayout } from "src/shared/ui/components/form-layout";
import { TextField } from "src/shared/ui/components/text-field";

import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";

import { useBudgetForm } from "src/features/transactions/presentation/hooks/forms/budget/use-budget-form.hook";
import { useDeleteBudget } from "src/features/transactions/presentation/hooks/use-cases/budget/delete-budget.hook";

interface BudgetFormProps {
    readonly currentAmount: number;
    /** When it is missing, the form is for the general budget. */
    readonly category?: CategoryEntity;
    readonly onClose: () => void;
}

export const BudgetForm = ({ currentAmount, category, onClose: handleClose }: BudgetFormProps): ReactElement => {
    const [isConfirmOpen, setIsConfirmOpen] = useState(false);
    const { amount, isPending, errorMessage, handleAmountChange, handleFormSubmit } = useBudgetForm({
        currentAmount,
        categoryId: category?.id,
        onClose: handleClose,
    });
    const { executeMutation, isPending: isDeleting } = useDeleteBudget({ categoryId: category?.id, onSuccess: handleClose });

    const name = category ? `máximo de ${category.name}` : "presupuesto mensual";
    const handleConfirmOpen = (): void => setIsConfirmOpen(true);
    const handleConfirmClose = (): void => setIsConfirmOpen(false);
    const handleDeleteConfirm = (): void => executeMutation();

    return (
        <FormLayout
            title={category ? `Máximo de ${category.name}` : "Presupuesto Mensual"}
            submitLabel="Guardar"
            isPending={isPending}
            errorMessage={errorMessage}
            onSubmit={handleFormSubmit}
            onClose={handleClose}
        >
            <TextField
                id="budget-amount"
                label={`¿Cuánto quieres gastar como máximo al mes${category ? ` en ${category.name}` : ""}?`}
                value={amount}
                placeholder="0.00"
                inputMode="decimal"
                onChange={handleAmountChange}
            />
            <p className="text-sm text-foreground-secondary">
                El conteo empieza de cero cada mes. Tus transacciones anteriores se conservan.
            </p>
            {currentAmount > 0 && (
                <button
                    type="button"
                    onClick={handleConfirmOpen}
                    className="min-h-12 rounded-xl border border-danger text-sm font-semibold text-white"
                >
                    Quitar {name}
                </button>
            )}
            {isConfirmOpen && (
                <ConfirmDialog
                    title={`¿Quitar el ${name}?`}
                    description="Dejarás de ver su avance. Tus transacciones no cambian."
                    confirmLabel="Quitar"
                    isPending={isDeleting}
                    onClose={handleConfirmClose}
                    onConfirm={handleDeleteConfirm}
                />
            )}
        </FormLayout>
    );
};
