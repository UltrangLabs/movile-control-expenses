import type { CategoryExpenseEntity } from "src/features/reports/core/domain/entities/category-expense.entity";
import type { MonthlyExpenseEntity } from "src/features/reports/core/domain/entities/monthly-expense.entity";

export abstract class ReportsDatasource {
    /** Always twelve months, including the ones without expenses. */
    public abstract getMonthlyExpenses(year: number): Promise<MonthlyExpenseEntity[]>;
    /** Only categories with expenses, from highest to lowest. The month goes from 0 to 11. */
    public abstract getCategoryExpenses(year: number, month: number): Promise<CategoryExpenseEntity[]>;
}
