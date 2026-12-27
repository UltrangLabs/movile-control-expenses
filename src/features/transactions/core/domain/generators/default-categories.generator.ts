import type { UUIDHelper } from "src/core/common/domain/types/uuid.type";

import { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import { CATEGORY_COLOR } from "src/features/transactions/core/domain/enums/category-color.enum";
import { CATEGORY_ICON } from "src/features/transactions/core/domain/enums/category-icon.enum";

export interface DefaultCategoriesGenerator {
    create(): CategoryEntity[];
}

export class DefaultCategoriesGeneratorImpl implements DefaultCategoriesGenerator {
    public constructor(private readonly uuidGenerator: UUIDHelper) {}

    public create(): CategoryEntity[] {
        return [
            new CategoryEntity({
                id: this.uuidGenerator(),
                name: "Alimentos",
                icon: CATEGORY_ICON.FOOD,
                color: CATEGORY_COLOR.ORANGE,
            }),
            new CategoryEntity({
                id: this.uuidGenerator(),
                name: "Transporte",
                icon: CATEGORY_ICON.TRANSPORT,
                color: CATEGORY_COLOR.BLUE,
            }),
            new CategoryEntity({
                id: this.uuidGenerator(),
                name: "Ocio",
                icon: CATEGORY_ICON.LEISURE,
                color: CATEGORY_COLOR.PURPLE,
            }),
            new CategoryEntity({
                id: this.uuidGenerator(),
                name: "Salud",
                icon: CATEGORY_ICON.HEALTH,
                color: CATEGORY_COLOR.PINK,
            }),
            new CategoryEntity({
                id: this.uuidGenerator(),
                name: "Compras",
                icon: CATEGORY_ICON.SHOPPING,
                color: CATEGORY_COLOR.YELLOW,
            }),
            new CategoryEntity({
                id: this.uuidGenerator(),
                name: "Servicios",
                icon: CATEGORY_ICON.SERVICES,
                color: CATEGORY_COLOR.TEAL,
            }),
            new CategoryEntity({
                id: this.uuidGenerator(),
                name: "Educación",
                icon: CATEGORY_ICON.EDUCATION,
                color: CATEGORY_COLOR.INDIGO,
            }),
            new CategoryEntity({
                id: this.uuidGenerator(),
                name: "Otros",
                icon: CATEGORY_ICON.OTHER,
                color: CATEGORY_COLOR.GRAY,
            }),
        ];
    }
}
