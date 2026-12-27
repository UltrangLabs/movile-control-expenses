import { Preferences } from "@capacitor/preferences";

import type { UUIDHelper } from "src/core/common/domain/types/uuid.type";
import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { STORAGE_KEYS } from "src/core/common/infrastructure/constants/storage-keys.constant";

import type { CategoryDatasource } from "src/features/transactions/core/domain/datasources/category.datasource";
import { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import type { DefaultCategoriesGenerator } from "src/features/transactions/core/domain/generators/default-categories.generator";

import type { CategoryMapper } from "src/features/transactions/core/infrastructure/mappers/category.mapper";

import type { SaveCategoryDto } from "src/features/transactions/core/application/dtos/categories/save-category.dto";

export class CategoryDataSourcePreferences implements CategoryDatasource {
    private readonly storageKey = STORAGE_KEYS.CATEGORIES;

    public constructor(
        private readonly defaultCategoriesGenerator: DefaultCategoriesGenerator,
        private readonly categoryMapper: CategoryMapper,
        private readonly uuidGenerator: UUIDHelper,
    ) {}

    public async getCategories(): Promise<CategoryEntity[]> {
        const { value } = await Preferences.get({ key: this.storageKey });

        if (value) {
            const rawData = JSON.parse(value) as unknown[];
            return this.categoryMapper.toArrayEntities(rawData);
        }

        const defaultCategories = this.defaultCategoriesGenerator.create();
        await this.saveCategories(defaultCategories);

        return defaultCategories;
    }

    public async createCategory(categoryDto: SaveCategoryDto): Promise<CategoryEntity> {
        const categories = await this.getCategories();
        const newCategory = new CategoryEntity({ id: this.uuidGenerator(), ...categoryDto });

        await this.saveCategories([...categories, newCategory]);

        return newCategory;
    }

    public async updateCategory(id: string, categoryDto: SaveCategoryDto): Promise<CategoryEntity> {
        const categories = await this.getCategories();
        this.validateExistence(categories, id);

        const updatedCategory = new CategoryEntity({ id, ...categoryDto });
        await this.saveCategories(categories.map((category) => (category.id === id ? updatedCategory : category)));

        return updatedCategory;
    }

    public async deleteCategory(id: string): Promise<void> {
        const categories = await this.getCategories();
        this.validateExistence(categories, id);

        await this.saveCategories(categories.filter((category) => category.id !== id));
    }

    public async reorderCategories(orderedIds: string[]): Promise<void> {
        const categories = await this.getCategories();
        const orderedCategories = orderedIds.flatMap((id) => categories.filter((category) => category.id === id));
        // A category missing in the new order goes last, so reordering never deletes any
        const remainingCategories = categories.filter((category) => !orderedIds.includes(category.id));

        await this.saveCategories([...orderedCategories, ...remainingCategories]);
    }

    private validateExistence(categories: CategoryEntity[], id: string): void {
        if (!categories.some((category) => category.id === id)) {
            throw CustomError.notFound({ message: "La categoría ya no existe", path: "id" });
        }
    }

    private async saveCategories(categories: CategoryEntity[]): Promise<void> {
        await Preferences.set({ key: this.storageKey, value: JSON.stringify(categories) });
    }
}
