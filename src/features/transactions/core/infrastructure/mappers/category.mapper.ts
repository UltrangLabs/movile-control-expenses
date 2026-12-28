import { ERROR_MESSAGES } from "src/core/errors/domain/constants/error-messages.constant";
import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import { CATEGORY_ICON } from "src/features/transactions/core/domain/enums/category-icon.enum";

export interface CategoryMapper {
    toEntity(rawObject: unknown): CategoryEntity;
    toArrayEntities(rawArray: unknown[]): CategoryEntity[];
}

export class CategoryMapperImpl implements CategoryMapper {
    public toEntity(rawObject: unknown): CategoryEntity {
        const { id, name, icon, color, monthlyLimit } = rawObject as Record<string, unknown>;

        if (!id || typeof id !== "string")
            throw CustomError.badRequest({
                payload: [{ message: ERROR_MESSAGES.DAMAGED_DATA, path: "id" }],
                path: "id",
            });
        if (!name || typeof name !== "string")
            throw CustomError.badRequest({
                payload: [{ message: ERROR_MESSAGES.DAMAGED_DATA, path: "name" }],
                path: "name",
            });
        if (!color || typeof color !== "string")
            throw CustomError.badRequest({
                payload: [{ message: ERROR_MESSAGES.DAMAGED_DATA, path: "color" }],
                path: "color",
            });

        return new CategoryEntity({
            id,
            name,
            // An icon outside the catalog must not prevent the app from opening
            icon: Object.values(CATEGORY_ICON).find((knownIcon) => knownIcon === icon) ?? CATEGORY_ICON.OTHER,
            color,
            // Without a valid maximum the category still works
            monthlyLimit: typeof monthlyLimit === "number" && monthlyLimit > 0 ? monthlyLimit : null,
        });
    }

    public toArrayEntities(rawArray: unknown[]): CategoryEntity[] {
        // An empty list would be saved over the damaged data with the next change
        if (!Array.isArray(rawArray))
            throw CustomError.badRequest({
                payload: [{ message: ERROR_MESSAGES.DAMAGED_DATA, path: "categories" }],
                path: "categories",
            });

        return rawArray.map((item) => this.toEntity(item));
    }
}
