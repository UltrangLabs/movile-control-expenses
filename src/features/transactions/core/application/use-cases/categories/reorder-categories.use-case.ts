import type { CategoriesRepository } from "src/features/transactions/core/domain/repositories/categories.repository";

export class ReorderCategoriesUseCase {
    public constructor(private readonly categoriesRepository: CategoriesRepository) {}

    public async execute(orderedIds: string[]): Promise<void> {
        await this.categoriesRepository.reorderCategories(orderedIds);
    }
}
