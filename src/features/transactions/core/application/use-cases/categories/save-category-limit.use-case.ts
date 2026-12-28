import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import type { CategoriesRepository } from "src/features/transactions/core/domain/repositories/categories.repository";

import type { BudgetDtoFactory } from "src/features/transactions/core/application/factories/interfaces/budget-dto-factory.interface";

export class SaveCategoryLimitUseCase {
    public constructor(
        private readonly categoriesRepository: CategoriesRepository,
        private readonly budgetDtoFactory: BudgetDtoFactory,
    ) {}

    /** The maximum of a category follows the same rules as the general budget. */
    public async execute(id: string, rawData: unknown): Promise<CategoryEntity> {
        const { amount } = this.budgetDtoFactory.createCreateBudgetDto(rawData);

        return await this.categoriesRepository.changeMonthlyLimit(id, amount);
    }
}
