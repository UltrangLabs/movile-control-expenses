import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";

import type { CategoryColor } from "src/features/transactions/core/domain/enums/category-color.enum";
import type { CategoryIcon } from "src/features/transactions/core/domain/enums/category-icon.enum";

/** Creating and editing a category require the same data. */
export interface SaveCategoryDto {
    name: string;
    icon: CategoryIcon;
    color: CategoryColor;
}

export class SaveCategoryDtoImpl implements SaveCategoryDto {
    public readonly name: string;
    public readonly icon: CategoryIcon;
    public readonly color: CategoryColor;

    private constructor(props: SaveCategoryDto) {
        const { name, icon, color } = props;

        this.name = name;
        this.icon = icon;
        this.color = color;
    }

    public static create(data: unknown, validator: EntityValidator<SaveCategoryDto>): SaveCategoryDto {
        const { name, icon, color } = validator.validate(data);

        return new SaveCategoryDtoImpl({ name, icon, color });
    }
}
