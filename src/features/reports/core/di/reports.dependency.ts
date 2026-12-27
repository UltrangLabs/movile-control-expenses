import { ReportsDataSourcePreferences } from "src/features/reports/core/infrastructure/datasources/preferences/reports.datasource";
import { ReportsRepositoryImpl } from "src/features/reports/core/infrastructure/repositories/reports.repository";

import { GetCategoryExpensesUseCase } from "src/features/reports/core/application/use-cases/reports/get-category-expenses.use-case";
import { GetMonthlyExpensesUseCase } from "src/features/reports/core/application/use-cases/reports/get-monthly-expenses.use-case";

import { ExecuteGetTransactionsUseCase } from "src/features/transactions/core/di/transaction.dependency";

//* DataSources
const reportsDataSource = new ReportsDataSourcePreferences(ExecuteGetTransactionsUseCase);

//* Repositories
const reportsRepository = new ReportsRepositoryImpl(reportsDataSource);

//* Use Cases
const getMonthlyExpensesUseCase = new GetMonthlyExpensesUseCase(reportsRepository);
const getCategoryExpensesUseCase = new GetCategoryExpensesUseCase(reportsRepository);

//* Use Cases Actions
export const ExecuteGetMonthlyExpensesUseCase = getMonthlyExpensesUseCase.execute.bind(getMonthlyExpensesUseCase);
export const ExecuteGetCategoryExpensesUseCase = getCategoryExpensesUseCase.execute.bind(getCategoryExpensesUseCase);
