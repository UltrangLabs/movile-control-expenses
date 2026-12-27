import type { CategoryExpenseEntity } from "src/features/reports/core/domain/entities/category-expense.entity";
import type { ReportsRepository } from "src/features/reports/core/domain/repositories/reports.repository";

export class GetCategoryExpensesUseCase {
    public constructor(private readonly reportsRepository: ReportsRepository) {}

    public async execute(year: number, month: number): Promise<CategoryExpenseEntity[]> {
        return await this.reportsRepository.getCategoryExpenses(year, month);
    }
}
