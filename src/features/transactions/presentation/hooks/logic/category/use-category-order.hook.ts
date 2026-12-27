import { useState } from "react";
import type { DragEndEvent } from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";

import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";

import { useReorderCategories } from "src/features/transactions/presentation/hooks/use-cases/categories/reorder-categories.hook";

export interface UseCategoryOrderReturn {
    orderedCategories: CategoryEntity[];
    handleDragEnd: (event: DragEndEvent) => void;
}

/** Shows the new order at once. If it cannot be saved, the stored order comes back. */
export const useCategoryOrder = (categories: CategoryEntity[]): UseCategoryOrderReturn => {
    const [pendingOrder, setPendingOrder] = useState<string[] | null>(null);
    const { executeMutation } = useReorderCategories();

    const orderedCategories = pendingOrder
        ? categories.toSorted((first, second) => pendingOrder.indexOf(first.id) - pendingOrder.indexOf(second.id))
        : categories;

    const handleDragEnd = ({ active, over }: DragEndEvent): void => {
        if (!over || active.id === over.id) {
            return;
        }

        const ids = orderedCategories.map(({ id }) => id);
        const newOrder = arrayMove(ids, ids.indexOf(String(active.id)), ids.indexOf(String(over.id)));

        setPendingOrder(newOrder);
        executeMutation(newOrder, { onSettled: () => setPendingOrder(null) });
    };

    return { orderedCategories, handleDragEnd };
};
