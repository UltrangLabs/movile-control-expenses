import type { CategoryDatasource } from "src/features/transactions/core/domain/datasources/category.datasource";
import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import type { CategoriesRepository } from "src/features/transactions/core/domain/repositories/categories.repository";

import type { SaveCategoryDto } from "src/features/transactions/core/application/dtos/categories/save-category.dto";

export class CategoriesRepositoryImpl implements CategoriesRepository {
    public constructor(private readonly categoryDatasource: CategoryDatasource) {}

    public getCategories(): Promise<CategoryEntity[]> {
        return this.categoryDatasource.getCategories();
    }

    public createCategory(categoryDto: SaveCategoryDto): Promise<CategoryEntity> {
        return this.categoryDatasource.createCategory(categoryDto);
    }

    public updateCategory(id: string, categoryDto: SaveCategoryDto): Promise<CategoryEntity> {
        return this.categoryDatasource.updateCategory(id, categoryDto);
    }

    public changeMonthlyLimit(id: string, monthlyLimit: number | null): Promise<CategoryEntity> {
        return this.categoryDatasource.changeMonthlyLimit(id, monthlyLimit);
    }

    public deleteCategory(id: string): Promise<void> {
        return this.categoryDatasource.deleteCategory(id);
    }

    public reorderCategories(orderedIds: string[]): Promise<void> {
        return this.categoryDatasource.reorderCategories(orderedIds);
    }
}
