import { uuidHelper } from "src/core/adapters/uuid/di/uuid.dependencies";

import { DefaultCategoriesGeneratorImpl } from "src/features/transactions/core/domain/generators/default-categories.generator";

import { DataSourceFactoryImpl } from "src/features/transactions/core/infrastructure/factories/create-all-datasource.factory";
import { BudgetMapperImpl } from "src/features/transactions/core/infrastructure/mappers/budget.mapper";
import { CategoryMapperImpl } from "src/features/transactions/core/infrastructure/mappers/category.mapper";
import { TransactionMapperImpl } from "src/features/transactions/core/infrastructure/mappers/transaction.mapper";
import { BudgetRepositoryImpl } from "src/features/transactions/core/infrastructure/repositories/budget.repository";
import { CategoriesRepositoryImpl } from "src/features/transactions/core/infrastructure/repositories/categories.repository";
import { TransactionRepositoryImpl } from "src/features/transactions/core/infrastructure/repositories/transaction.repository";

import { BudgetDtoFactoryImpl } from "src/features/transactions/core/application/factories/budget-dto.factory";
import { CategoryDtoFactoryImpl } from "src/features/transactions/core/application/factories/category-dto.factory";
import { TransactionDtoFactoryImpl } from "src/features/transactions/core/application/factories/transaction-dto.factory";
import { DeleteBudgetUseCase } from "src/features/transactions/core/application/use-cases/budget/delete-budget.use-case";
import { GetBudgetUseCase } from "src/features/transactions/core/application/use-cases/budget/get-budget.use-case";
import { SaveBudgetUseCase } from "src/features/transactions/core/application/use-cases/budget/save-budget.use-case";
import { CreateCategoryUseCase } from "src/features/transactions/core/application/use-cases/categories/create-category.use-case";
import { DeleteCategoryUseCase } from "src/features/transactions/core/application/use-cases/categories/delete-category.use-case";
import { DeleteCategoryLimitUseCase } from "src/features/transactions/core/application/use-cases/categories/delete-category-limit.use-case";
import { GetCategoriesUseCase } from "src/features/transactions/core/application/use-cases/categories/get-categories.use-case";
import { ReorderCategoriesUseCase } from "src/features/transactions/core/application/use-cases/categories/reorder-categories.use-case";
import { SaveCategoryLimitUseCase } from "src/features/transactions/core/application/use-cases/categories/save-category-limit.use-case";
import { UpdateCategoryUseCase } from "src/features/transactions/core/application/use-cases/categories/update-category.use-case";
import { DeleteTransactionUseCase } from "src/features/transactions/core/application/use-cases/transactions/delete-transaction.use-case";
import { GetFilteredTransactionsUseCase } from "src/features/transactions/core/application/use-cases/transactions/get-filtered-transactions.use-case";
import { GetTransactionsUseCase } from "src/features/transactions/core/application/use-cases/transactions/get-transactions.use-case";

import { validatorTransactionFeatureContainer } from "src/features/transactions/core/di/transaction-validators.dependency";

//* Factories
export const defaultCategoriesFactory = new DefaultCategoriesGeneratorImpl(uuidHelper);

//* 1. Mappers
const transactionMapper = new TransactionMapperImpl();
const budgetMapper = new BudgetMapperImpl();
const categoryMapper = new CategoryMapperImpl();

//* 2. DataSources
const dataSourceFactory = new DataSourceFactoryImpl(
    transactionMapper,
    budgetMapper,
    categoryMapper,
    defaultCategoriesFactory,
    uuidHelper,
);

const transactionDataSource = dataSourceFactory.createTransactionDataSource();
const budgetDataSource = dataSourceFactory.createBudgetDataSource();
const categoriesDataSource = dataSourceFactory.createCategoryDataSource();

//* 3. Repositories
export const transactionRepository = new TransactionRepositoryImpl(transactionDataSource);
const budgetRepository = new BudgetRepositoryImpl(budgetDataSource);
const categoriesRepository = new CategoriesRepositoryImpl(categoriesDataSource);

//* 4. Validators

const { budgetValidatorContainer, categoryValidatorContainer, transactionValidatorContainer } =
    validatorTransactionFeatureContainer;
const { createTransactionValidator, updateTransactionValidator } = transactionValidatorContainer;
const { createBudgetValidator } = budgetValidatorContainer;

//* 5. Factories
export const transactionDtoFactory = new TransactionDtoFactoryImpl(createTransactionValidator, updateTransactionValidator);
const categoryDtoFactory = new CategoryDtoFactoryImpl(categoryValidatorContainer.saveCategoryValidator);
const budgetDtoFactory = new BudgetDtoFactoryImpl(createBudgetValidator);

//* 6. Use Cases
// Transaction Use Cases
const getTransactionsUseCase = new GetTransactionsUseCase(transactionRepository);
const getFilteredTransactionsUseCase = new GetFilteredTransactionsUseCase(transactionRepository);
const deleteTransactionUseCase = new DeleteTransactionUseCase(transactionRepository);

// Budget Use Cases
const getBudgetUseCase = new GetBudgetUseCase(budgetRepository);
const saveBudgetUseCase = new SaveBudgetUseCase(budgetRepository, budgetDtoFactory);
const deleteBudgetUseCase = new DeleteBudgetUseCase(budgetRepository);

// Categories Use Cases
const getCategoriesUseCase = new GetCategoriesUseCase(categoriesRepository);
const createCategoryUseCase = new CreateCategoryUseCase(categoriesRepository, categoryDtoFactory);
const updateCategoryUseCase = new UpdateCategoryUseCase(categoriesRepository, categoryDtoFactory);
const deleteCategoryUseCase = new DeleteCategoryUseCase(categoriesRepository, transactionRepository);
const saveCategoryLimitUseCase = new SaveCategoryLimitUseCase(categoriesRepository, budgetDtoFactory);
const deleteCategoryLimitUseCase = new DeleteCategoryLimitUseCase(categoriesRepository);
const reorderCategoriesUseCase = new ReorderCategoriesUseCase(categoriesRepository);

//* 7. Use Cases Actions
// Transactions actions
export const ExecuteGetTransactionsUseCase = getTransactionsUseCase.execute.bind(getTransactionsUseCase);
export const ExecuteGetFilteredTransactionsUseCase = getFilteredTransactionsUseCase.execute.bind(getFilteredTransactionsUseCase);
export const ExecuteDeleteTransactionUseCase = deleteTransactionUseCase.execute.bind(deleteTransactionUseCase);

// Budget actions
export const ExecuteGetBudgetUseCase = getBudgetUseCase.execute.bind(getBudgetUseCase);
export const ExecuteSaveBudgetUseCase = saveBudgetUseCase.execute.bind(saveBudgetUseCase);
export const ExecuteDeleteBudgetUseCase = deleteBudgetUseCase.execute.bind(deleteBudgetUseCase);

// Categories actions
export const ExecuteGetCategoriesUseCase = getCategoriesUseCase.execute.bind(getCategoriesUseCase);
export const ExecuteCreateCategoryUseCase = createCategoryUseCase.execute.bind(createCategoryUseCase);
export const ExecuteUpdateCategoryUseCase = updateCategoryUseCase.execute.bind(updateCategoryUseCase);
export const ExecuteDeleteCategoryUseCase = deleteCategoryUseCase.execute.bind(deleteCategoryUseCase);
export const ExecuteReorderCategoriesUseCase = reorderCategoriesUseCase.execute.bind(reorderCategoriesUseCase);
export const ExecuteSaveCategoryLimitUseCase = saveCategoryLimitUseCase.execute.bind(saveCategoryLimitUseCase);
export const ExecuteDeleteCategoryLimitUseCase = deleteCategoryLimitUseCase.execute.bind(deleteCategoryLimitUseCase);
