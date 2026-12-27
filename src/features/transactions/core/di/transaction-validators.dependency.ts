import { createValidator } from "src/core/adapters/validators/di/validator.dependencies";

import type { ValidatorCreator } from "src/core/adapters/validators/domain/interfaces/strategies/validators-strategy.interface";

import { BudgetZodValidatorContainer } from "src/features/transactions/core/application/validators/budget/budget-container.validator";
import { CategoryZodValidatorContainer } from "src/features/transactions/core/application/validators/category/category-container.validator";
import type { TransactionFeatureValidator } from "src/features/transactions/core/application/validators/interface/transaction-feat.interface";
import { TransactionZodValidatorContainer } from "src/features/transactions/core/application/validators/transaction/transaction-container.validator";

const validator: ValidatorCreator = createValidator;

const budgetValidators = new BudgetZodValidatorContainer(validator);
const categoryValidators = new CategoryZodValidatorContainer(validator);
const transactionValidators = new TransactionZodValidatorContainer(validator);

export const validatorTransactionFeatureContainer: TransactionFeatureValidator = {
    budgetValidatorContainer: budgetValidators.generateBudgetValidators(),
    categoryValidatorContainer: categoryValidators.generateCategoryValidators(),
    transactionValidatorContainer: transactionValidators.generateTransactionValidators(),
};
