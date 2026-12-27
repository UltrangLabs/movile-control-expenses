import type { ChangeEvent, SyntheticEvent } from "react";
import { useState } from "react";

import { getErrorMessage } from "src/shared/helpers/error-message.helper";

import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import { CATEGORY_COLOR } from "src/features/transactions/core/domain/enums/category-color.enum";
import { CATEGORY_ICON, type CategoryIcon } from "src/features/transactions/core/domain/enums/category-icon.enum";

import { useSaveCategory } from "src/features/transactions/presentation/hooks/use-cases/categories/save-category.hook";

interface CategoryFormValues {
    name: string;
    icon: CategoryIcon;
    color: string;
}

interface UseCategoryFormProps {
    readonly category: CategoryEntity | undefined;
    readonly onClose: () => void;
}

export interface UseCategoryFormReturn {
    values: CategoryFormValues;
    isPending: boolean;
    errorMessage: string;
    handleNameChange: (event: ChangeEvent<HTMLInputElement>) => void;
    handleIconChange: (icon: CategoryIcon) => void;
    handleColorChange: (color: string) => void;
    handleFormSubmit: (event: SyntheticEvent) => void;
}

export const useCategoryForm = ({ category, onClose }: UseCategoryFormProps): UseCategoryFormReturn => {
    const [values, setValues] = useState<CategoryFormValues>({
        name: category?.name ?? "",
        icon: category?.icon ?? CATEGORY_ICON.FOOD,
        color: category?.color ?? CATEGORY_COLOR.ORANGE,
    });
    const { executeMutation, isPending, errorDetails } = useSaveCategory({ categoryId: category?.id, onSuccess: onClose });

    const updateValues = (changes: Partial<CategoryFormValues>): void => {
        setValues((currentValues) => ({ ...currentValues, ...changes }));
    };

    const handleFormSubmit = (event: SyntheticEvent): void => {
        event.preventDefault();
        executeMutation(values);
    };

    return {
        values,
        isPending,
        errorMessage: errorDetails ? getErrorMessage(errorDetails) : "",
        handleNameChange: (event) => updateValues({ name: event.target.value }),
        handleIconChange: (icon) => updateValues({ icon }),
        handleColorChange: (color) => updateValues({ color }),
        handleFormSubmit,
    };
};
