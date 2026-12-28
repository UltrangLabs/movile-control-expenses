import { Preferences } from "@capacitor/preferences";

import type { UUIDHelper } from "src/core/common/domain/types/uuid.type";
import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { STORAGE_KEYS } from "src/core/common/infrastructure/constants/storage-keys.constant";
import { runExclusiveWrite } from "src/core/common/infrastructure/helpers/exclusive-write.helper";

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
        return (await this.readSavedCategories()) ?? (await runExclusiveWrite(() => this.readOrCreateCategories()));
    }

    public async createCategory(categoryDto: SaveCategoryDto): Promise<CategoryEntity> {
        return await runExclusiveWrite(async () => {
            const categories = await this.readOrCreateCategories();
            const newCategory = new CategoryEntity({ id: this.uuidGenerator(), ...categoryDto });

            await this.saveCategories([...categories, newCategory]);

            return newCategory;
        });
    }

    public async updateCategory(id: string, categoryDto: SaveCategoryDto): Promise<CategoryEntity> {
        return await this.changeCategory(id, categoryDto);
    }

    public async changeMonthlyLimit(id: string, monthlyLimit: number | null): Promise<CategoryEntity> {
        return await this.changeCategory(id, { monthlyLimit });
    }

    public async deleteCategory(id: string): Promise<void> {
        return await runExclusiveWrite(async () => {
            const categories = await this.readOrCreateCategories();

            if (!categories.some((category) => category.id === id)) {
                throw this.createNotFoundError();
            }

            await this.saveCategories(categories.filter((category) => category.id !== id));
        });
    }

    public async reorderCategories(orderedIds: string[]): Promise<void> {
        return await runExclusiveWrite(async () => {
            const categories = await this.readOrCreateCategories();
            const orderedCategories = orderedIds.flatMap((id) => categories.filter((category) => category.id === id));
            // A category missing in the new order goes last, so reordering never deletes any
            const remainingCategories = categories.filter((category) => !orderedIds.includes(category.id));

            await this.saveCategories([...orderedCategories, ...remainingCategories]);
        });
    }

    /** Keeps the data that is not in the changes. */
    private async changeCategory(id: string, changes: Partial<CategoryEntity>): Promise<CategoryEntity> {
        return await runExclusiveWrite(async () => {
            const categories = await this.readOrCreateCategories();
            const category = categories.find((savedCategory) => savedCategory.id === id);

            if (!category) {
                throw this.createNotFoundError();
            }

            const updatedCategory = new CategoryEntity({ ...category, ...changes });
            await this.saveCategories(categories.map((item) => (item.id === id ? updatedCategory : item)));

            return updatedCategory;
        });
    }

    private async readSavedCategories(): Promise<CategoryEntity[] | null> {
        const { value } = await Preferences.get({ key: this.storageKey });

        return value ? this.categoryMapper.toArrayEntities(JSON.parse(value) as unknown[]) : null;
    }

    /** Creates the initial data the first time, so it must run inside an exclusive write. */
    private async readOrCreateCategories(): Promise<CategoryEntity[]> {
        const savedCategories = await this.readSavedCategories();

        if (savedCategories) {
            return savedCategories;
        }

        const defaultCategories = this.defaultCategoriesGenerator.create();
        await this.saveCategories(defaultCategories);

        return defaultCategories;
    }

    private createNotFoundError(): CustomError {
        return CustomError.notFound({ message: "La categoría ya no existe", path: "id" });
    }

    private async saveCategories(categories: CategoryEntity[]): Promise<void> {
        await Preferences.set({ key: this.storageKey, value: JSON.stringify(categories) });
    }
}
