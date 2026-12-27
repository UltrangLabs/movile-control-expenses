import type { ValidatorCreator } from "src/core/adapters/validators/domain/interfaces/strategies/validators-strategy.interface";

import type { SaveCategoryDto } from "src/features/transactions/core/application/dtos/categories/save-category.dto";
import type { CategoryValidatorContainer } from "src/features/transactions/core/application/validators/category/interfaces/container-response.interface";
import type { GenerateValidatorCategoryContainer } from "src/features/transactions/core/application/validators/category/interfaces/generate-container.interface";
import { SaveCategoryValidateSchema } from "src/features/transactions/core/application/validators/category/schemas/save-category.schema";

export class CategoryZodValidatorContainer implements GenerateValidatorCategoryContainer {
    public constructor(private readonly validatorCreator: ValidatorCreator) {}

    public generateCategoryValidators(): CategoryValidatorContainer {
        return {
            saveCategoryValidator: this.validatorCreator<SaveCategoryDto>(SaveCategoryValidateSchema),
        };
    }
}
