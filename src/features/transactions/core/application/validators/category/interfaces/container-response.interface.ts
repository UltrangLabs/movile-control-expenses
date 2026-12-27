import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";

import type { SaveCategoryDto } from "src/features/transactions/core/application/dtos/categories/save-category.dto";

export interface CategoryValidatorContainer {
    saveCategoryValidator: EntityValidator<SaveCategoryDto>;
}
