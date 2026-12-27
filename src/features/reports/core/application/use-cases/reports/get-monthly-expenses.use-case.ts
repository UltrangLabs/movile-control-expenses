import type { MonthlyExpenseEntity } from "src/features/reports/core/domain/entities/monthly-expense.entity";
import type { ReportsRepository } from "src/features/reports/core/domain/repositories/reports.repository";

export class GetMonthlyExpensesUseCase {
    public constructor(private readonly reportsRepository: ReportsRepository) {}

    public async execute(year: number): Promise<MonthlyExpenseEntity[]> {
        return await this.reportsRepository.getMonthlyExpenses(year);
    }
}
