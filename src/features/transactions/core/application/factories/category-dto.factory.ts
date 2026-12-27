import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";

import {
    type SaveCategoryDto,
    SaveCategoryDtoImpl,
} from "src/features/transactions/core/application/dtos/categories/save-category.dto";
import type { CategoryDtoFactory } from "src/features/transactions/core/application/factories/interfaces/category-dto-factory.interface";

export class CategoryDtoFactoryImpl implements CategoryDtoFactory {
    public constructor(private readonly saveValidator: EntityValidator<SaveCategoryDto>) {}

    public createSaveCategoryDto(rawData: unknown): SaveCategoryDto {
        return SaveCategoryDtoImpl.create(rawData, this.saveValidator);
    }
}
