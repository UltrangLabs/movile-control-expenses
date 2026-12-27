import type { ReactElement } from "react";
import {
    type Active,
    type Announcements,
    closestCenter,
    DndContext,
    KeyboardSensor,
    type Over,
    PointerSensor,
    useSensor,
    useSensors,
} from "@dnd-kit/core";
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from "@dnd-kit/sortable";

import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";

import { useCategoryOrder } from "src/features/transactions/presentation/hooks/logic/category/use-category-order.hook";
import { CategoryItem } from "src/features/transactions/presentation/ui/components/category/category-item";

const SCREEN_READER_INSTRUCTIONS = {
    draggable:
        "Pulsa espacio para tomar la categoría, muévela con las flechas y pulsa espacio para soltarla o Escape para cancelar.",
};

interface CategoryListProps {
    readonly categories: CategoryEntity[];
    readonly onEdit: (categoryId: string) => void;
    readonly onDelete: (categoryId: string) => void;
}

export const CategoryList = (props: CategoryListProps): ReactElement => {
    const { categories, onEdit: handleEdit, onDelete: handleDelete } = props;
    const { orderedCategories, handleDragEnd } = useCategoryOrder(categories);
    const sensors = useSensors(
        useSensor(PointerSensor),
        useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates }),
    );

    const getName = ({ id }: Active | Over): string => categories.find((category) => category.id === id)?.name ?? "";
    const getPosition = ({ id }: Over): string => {
        const position = orderedCategories.findIndex((category) => category.id === id) + 1;

        return `posición ${position} de ${orderedCategories.length}`;
    };

    const announcements: Announcements = {
        onDragStart: ({ active }) => `Tomaste ${getName(active)}.`,
        onDragOver: ({ active, over }) => (over ? `${getName(active)} está en la ${getPosition(over)}.` : undefined),
        onDragEnd: ({ active, over }) => (over ? `Soltaste ${getName(active)} en la ${getPosition(over)}.` : undefined),
        onDragCancel: ({ active }) => `Se canceló el movimiento de ${getName(active)}.`,
    };

    return (
        <DndContext
            sensors={sensors}
            collisionDetection={closestCenter}
            onDragEnd={handleDragEnd}
            accessibility={{ announcements, screenReaderInstructions: SCREEN_READER_INSTRUCTIONS }}
        >
            <SortableContext items={orderedCategories.map(({ id }) => id)} strategy={verticalListSortingStrategy}>
                <ul className="space-y-2">
                    {orderedCategories.map((category) => (
                        <CategoryItem key={category.id} category={category} onEdit={handleEdit} onDelete={handleDelete} />
                    ))}
                </ul>
            </SortableContext>
        </DndContext>
    );
};
