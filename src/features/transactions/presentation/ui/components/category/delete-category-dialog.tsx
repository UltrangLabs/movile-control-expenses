import { type ChangeEvent, type ReactElement, useState } from "react";

import { ConfirmDialog } from "src/shared/ui/components/confirm-dialog";

import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";

import { useDeleteCategory } from "src/features/transactions/presentation/hooks/use-cases/categories/delete-category.hook";

interface DeleteCategoryDialogProps {
    readonly category: CategoryEntity;
    readonly otherCategories: CategoryEntity[];
    readonly transactionCount: number;
    readonly onClose: () => void;
}

export const DeleteCategoryDialog = (props: DeleteCategoryDialogProps): ReactElement => {
    const { category, otherCategories, transactionCount, onClose: handleClose } = props;
    const [replacementId, setReplacementId] = useState("");
    const { executeMutation, isPending } = useDeleteCategory({ onSettled: handleClose });

    const isInUse = transactionCount > 0;
    const limitNotice = category.monthlyLimit ? " También se quitará su máximo al mes." : "";

    const handleReplacementChange = (event: ChangeEvent<HTMLSelectElement>): void => setReplacementId(event.target.value);
    const handleDeleteConfirm = (): void => {
        executeMutation({ id: category.id, replacementId: isInUse ? replacementId : undefined });
    };

    if (otherCategories.length === 0) {
        return (
            <ConfirmDialog
                title="No se puede eliminar"
                description="Debe quedar al menos una categoría. Crea otra antes de eliminar esta."
                confirmLabel="Eliminar"
                isPending={false}
                onClose={handleClose}
            />
        );
    }

    if (!isInUse) {
        return (
            <ConfirmDialog
                title="Eliminar categoría"
                description={`Se eliminará "${category.name}". Esta acción no se puede deshacer.${limitNotice}`}
                confirmLabel="Eliminar"
                isPending={isPending}
                onClose={handleClose}
                onConfirm={handleDeleteConfirm}
            />
        );
    }

    const countLabel = transactionCount === 1 ? "1 transacción" : `${transactionCount} transacciones`;

    return (
        <ConfirmDialog
            title="Eliminar categoría"
            description={`"${category.name}" tiene ${countLabel}. Elige a qué categoría pasarán antes de eliminarla.${limitNotice}`}
            confirmLabel="Eliminar"
            isPending={isPending}
            isConfirmDisabled={!replacementId}
            onClose={handleClose}
            onConfirm={handleDeleteConfirm}
        >
            <label htmlFor="category-replacement" className="mb-2 mt-4 block text-xs font-medium text-foreground-muted">
                Pasar a
            </label>
            <select
                id="category-replacement"
                value={replacementId}
                onChange={handleReplacementChange}
                className="min-h-12 w-full rounded-xl border border-border-strong bg-surface-overlay px-3 text-base text-white"
            >
                <option value="" disabled>
                    Selecciona una categoría
                </option>
                {otherCategories.map(({ id, name }) => (
                    <option key={id} value={id}>
                        {name}
                    </option>
                ))}
            </select>
        </ConfirmDialog>
    );
};
