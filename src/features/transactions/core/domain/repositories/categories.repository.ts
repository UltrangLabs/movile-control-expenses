import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";

import type { SaveCategoryDto } from "src/features/transactions/core/application/dtos/categories/save-category.dto";

export abstract class CategoriesRepository {
    /** Categories in the order chosen by the user. */
    public abstract getCategories(): Promise<CategoryEntity[]>;
    public abstract createCategory(categoryDto: SaveCategoryDto): Promise<CategoryEntity>;
    public abstract updateCategory(id: string, categoryDto: SaveCategoryDto): Promise<CategoryEntity>;
    /** Null removes the maximum. */
    public abstract changeMonthlyLimit(id: string, monthlyLimit: number | null): Promise<CategoryEntity>;
    public abstract deleteCategory(id: string): Promise<void>;
    public abstract reorderCategories(orderedIds: string[]): Promise<void>;
}
