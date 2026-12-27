import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";

/** Two categories with the same name could not be told apart. Pass the id of the category being edited to skip it. */
export const validateUniqueCategoryName = (categories: CategoryEntity[], name: string, editedId?: string): void => {
    const isRepeated = categories.some((category) => {
        return category.id !== editedId && category.name.toLowerCase() === name.toLowerCase();
    });

    if (isRepeated) {
        throw CustomError.conflict({ message: "Ya existe una categoría con ese nombre", path: "name" });
    }
};
