import { type ReactElement, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, Plus } from "lucide-react";

import { APP_PATHS } from "src/core/common/presentation/routes/routes";

import { ICON_SIZES } from "src/shared/constants/theme.constant";
import { FormPanel } from "src/shared/ui/components/form-panel";

import { useCategoryPanel } from "src/features/transactions/presentation/hooks/logic/category/use-category-panel.hook";
import { useGetCategories } from "src/features/transactions/presentation/hooks/use-cases/categories/get-categories.hook";
import { useGetTransactions } from "src/features/transactions/presentation/hooks/use-cases/transactions/get-transactions.hook";
import { CategoryForm } from "src/features/transactions/presentation/ui/components/category/category-form";
import { CategoryList } from "src/features/transactions/presentation/ui/components/category/category-list";
import { DeleteCategoryDialog } from "src/features/transactions/presentation/ui/components/category/delete-category-dialog";

export const CategoriesView = (): ReactElement => {
    const { data: categories = [] } = useGetCategories();
    const { data: transactions = [] } = useGetTransactions();
    const { isCreating, editingId, handleCreateOpen, handleEditOpen, handlePanelClose } = useCategoryPanel();
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const editingCategory = categories.find(({ id }) => id === editingId);
    const deletingCategory = categories.find(({ id }) => id === deletingId);

    const handleDeleteOpen = (categoryId: string): void => setDeletingId(categoryId);
    const handleDeleteClose = (): void => setDeletingId(null);

    return (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-4 pb-10 animate-slide-up md:p-8">
            <div className="flex items-center gap-1">
                <Link
                    to={APP_PATHS.MORE}
                    aria-label="Volver a Más"
                    className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-foreground-secondary"
                >
                    <ChevronLeft size={ICON_SIZES.huge} />
                </Link>
                <h2 className="flex-1 text-base font-bold text-white">Mis Categorías</h2>
                <button
                    type="button"
                    onClick={handleCreateOpen}
                    aria-label="Nueva categoría"
                    className="flex min-h-11 items-center gap-1.5 rounded-full border border-border-strong px-4 text-sm font-medium text-primary-light"
                >
                    <Plus size={ICON_SIZES.small} />
                    Nueva
                </button>
            </div>
            <p className="text-xs text-foreground-muted">Arrastra para cambiar el orden en que aparecen al registrar un gasto.</p>

            <CategoryList categories={categories} onEdit={handleEditOpen} onDelete={handleDeleteOpen} />

            {(isCreating || editingCategory) && (
                <FormPanel label={editingCategory ? "Editar categoría" : "Nueva categoría"} onClose={handlePanelClose}>
                    <CategoryForm category={editingCategory} onClose={handlePanelClose} />
                </FormPanel>
            )}

            {deletingCategory && (
                <DeleteCategoryDialog
                    category={deletingCategory}
                    otherCategories={categories.filter(({ id }) => id !== deletingCategory.id)}
                    transactionCount={transactions.filter(({ categoryId }) => categoryId === deletingCategory.id).length}
                    onClose={handleDeleteClose}
                />
            )}
        </div>
    );
};
