import type { ReportsDatasource } from "src/features/reports/core/domain/datasources/reports.datasource";
import type { CategoryExpenseEntity } from "src/features/reports/core/domain/entities/category-expense.entity";
import type { MonthlyExpenseEntity } from "src/features/reports/core/domain/entities/monthly-expense.entity";
import type { ReportsRepository } from "src/features/reports/core/domain/repositories/reports.repository";

export class ReportsRepositoryImpl implements ReportsRepository {
    public constructor(private readonly reportsDatasource: ReportsDatasource) {}

    public getMonthlyExpenses(year: number): Promise<MonthlyExpenseEntity[]> {
        return this.reportsDatasource.getMonthlyExpenses(year);
    }

    public getCategoryExpenses(year: number, month: number): Promise<CategoryExpenseEntity[]> {
        return this.reportsDatasource.getCategoryExpenses(year, month);
    }
}
