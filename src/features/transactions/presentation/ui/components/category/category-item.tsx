import type { ReactElement } from "react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { GripVertical, Pencil, Trash2 } from "lucide-react";

import { ICON_SIZES } from "src/shared/constants/theme.constant";

import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";

import { CategoryIconImage } from "src/features/transactions/presentation/ui/components/category/category-icon-image";

const ACTION_CLASS_NAME = "flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full";

interface CategoryItemProps {
    readonly category: CategoryEntity;
    readonly onEdit: (categoryId: string) => void;
    readonly onDelete: (categoryId: string) => void;
}

export const CategoryItem = ({ category, onEdit, onDelete }: CategoryItemProps): ReactElement => {
    const { id, name, icon, color } = category;
    const { attributes, listeners, setNodeRef, setActivatorNodeRef, transform, transition, isDragging } = useSortable({
        id,
        attributes: { roleDescription: "elemento ordenable" },
    });

    const handleEditClick = (): void => onEdit(id);
    const handleDeleteClick = (): void => onDelete(id);

    return (
        <li
            ref={setNodeRef}
            // The list is vertical, so the item does not follow the finger sideways
            style={{ transform: CSS.Translate.toString(transform && { ...transform, x: 0 }), transition }}
            className={`relative flex items-center gap-1 rounded-2xl border bg-surface py-2 pl-1 pr-2 ${
                isDragging ? "z-10 border-primary-light shadow-xl" : "border-border"
            }`}
        >
            <button
                type="button"
                ref={setActivatorNodeRef}
                {...attributes}
                {...listeners}
                aria-label={`Mover ${name}`}
                className={`${ACTION_CLASS_NAME} cursor-grab touch-none text-foreground-muted`}
            >
                <GripVertical size={ICON_SIZES.large} />
            </button>
            <span
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-lg"
                style={{ background: `${color}40` }}
            >
                <CategoryIconImage icon={icon} />
            </span>
            <span className="ml-2 min-w-0 flex-1 truncate font-semibold text-white">{name}</span>
            <button
                type="button"
                onClick={handleEditClick}
                aria-label={`Editar ${name}`}
                className={`${ACTION_CLASS_NAME} text-primary-light`}
            >
                <Pencil size={ICON_SIZES.medium} />
            </button>
            <button
                type="button"
                onClick={handleDeleteClick}
                aria-label={`Eliminar ${name}`}
                className={`${ACTION_CLASS_NAME} text-danger`}
            >
                <Trash2 size={ICON_SIZES.medium} />
            </button>
        </li>
    );
};
