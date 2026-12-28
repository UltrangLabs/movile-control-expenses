import type { CategoriesRepository } from "src/features/transactions/core/domain/repositories/categories.repository";

export class DeleteCategoryLimitUseCase {
    public constructor(private readonly categoriesRepository: CategoriesRepository) {}

    public async execute(id: string): Promise<void> {
        await this.categoriesRepository.changeMonthlyLimit(id, null);
    }
}
