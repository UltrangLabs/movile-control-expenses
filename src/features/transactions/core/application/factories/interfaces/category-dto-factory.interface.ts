import type { SaveCategoryDto } from "src/features/transactions/core/application/dtos/categories/save-category.dto";

export interface CategoryDtoFactory {
    createSaveCategoryDto(rawData: unknown): SaveCategoryDto;
}
