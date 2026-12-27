import type { ReactElement } from "react";

import { FormLayout } from "src/shared/ui/components/form-layout";
import { OptionGrid } from "src/shared/ui/components/option-grid";
import { TextField } from "src/shared/ui/components/text-field";

import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import { CATEGORY_COLOR, type CategoryColor } from "src/features/transactions/core/domain/enums/category-color.enum";
import { CATEGORY_ICON } from "src/features/transactions/core/domain/enums/category-icon.enum";

import { CATEGORY_ICONS } from "src/features/transactions/presentation/constants/category-icons.constant";
import { useCategoryForm } from "src/features/transactions/presentation/hooks/logic/category/use-category-form.hook";
import { CategoryIconImage } from "src/features/transactions/presentation/ui/components/category/category-icon-image";

const COLOR_LABELS: Record<CategoryColor, string> = {
    [CATEGORY_COLOR.ORANGE]: "Naranja",
    [CATEGORY_COLOR.BLUE]: "Azul",
    [CATEGORY_COLOR.PURPLE]: "Morado",
    [CATEGORY_COLOR.PINK]: "Rosado",
    [CATEGORY_COLOR.YELLOW]: "Amarillo",
    [CATEGORY_COLOR.TEAL]: "Turquesa",
    [CATEGORY_COLOR.INDIGO]: "Índigo",
    [CATEGORY_COLOR.RED]: "Rojo",
    [CATEGORY_COLOR.GREEN]: "Verde",
    [CATEGORY_COLOR.GRAY]: "Gris",
};

const ICON_OPTIONS = Object.values(CATEGORY_ICON).map((icon) => ({
    value: icon,
    label: CATEGORY_ICONS[icon].label,
    content: <CategoryIconImage icon={icon} />,
}));

const COLOR_OPTIONS = Object.values(CATEGORY_COLOR).map((color) => ({
    value: color,
    label: COLOR_LABELS[color],
    content: <span className="h-8 w-8 rounded-full" style={{ background: color }} />,
}));

interface CategoryFormProps {
    readonly category: CategoryEntity | undefined;
    readonly onClose: () => void;
}

export const CategoryForm = ({ category, onClose: handleClose }: CategoryFormProps): ReactElement => {
    const { values, isPending, errorMessage, ...handlers } = useCategoryForm({ category, onClose: handleClose });
    const { handleNameChange, handleIconChange, handleColorChange, handleFormSubmit } = handlers;

    return (
        <FormLayout
            title={category ? "Editar Categoría" : "Nueva Categoría"}
            submitLabel="Guardar Categoría"
            isPending={isPending}
            errorMessage={errorMessage}
            onSubmit={handleFormSubmit}
            onClose={handleClose}
        >
            <TextField
                id="category-name"
                label="Nombre"
                value={values.name}
                placeholder="Ej. Mascotas"
                onChange={handleNameChange}
            />
            <OptionGrid label="Ícono" options={ICON_OPTIONS} selectedValue={values.icon} onSelect={handleIconChange} />
            <OptionGrid label="Color" options={COLOR_OPTIONS} selectedValue={values.color} onSelect={handleColorChange} />
        </FormLayout>
    );
};
