import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import { validateUniqueCategoryName } from "src/features/transactions/core/domain/helpers/category-name.helper";
import type { CategoriesRepository } from "src/features/transactions/core/domain/repositories/categories.repository";

import type { CategoryDtoFactory } from "src/features/transactions/core/application/factories/interfaces/category-dto-factory.interface";

export class UpdateCategoryUseCase {
    public constructor(
        private readonly categoriesRepository: CategoriesRepository,
        private readonly categoryDtoFactory: CategoryDtoFactory,
    ) {}

    public async execute(id: string, rawData: unknown): Promise<CategoryEntity> {
        const categoryDto = this.categoryDtoFactory.createSaveCategoryDto(rawData);
        validateUniqueCategoryName(await this.categoriesRepository.getCategories(), categoryDto.name, id);

        return await this.categoriesRepository.updateCategory(id, categoryDto);
    }
}
