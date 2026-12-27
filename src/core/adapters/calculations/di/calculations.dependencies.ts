import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";

import { MonthlyExpensesGeneratorSingleton } from "src/core/adapters/calculations/infrastructure/generator/monthly-expenses.generator";
import { MonthlyIncomeGeneratorSingleton } from "src/core/adapters/calculations/infrastructure/generator/monthly-income.generator";
import { TotalNetGeneratorSingleton } from "src/core/adapters/calculations/infrastructure/generator/total-net.generator";

const adapterTotalNetGenerator = TotalNetGeneratorSingleton.getInstance();
const adapterMonthlyExpensesGenerator = MonthlyExpensesGeneratorSingleton.getInstance();
const adapterMonthlyIncomeGenerator = MonthlyIncomeGeneratorSingleton.getInstance();

export const calculateTotalNet = (accounts: AccountEntity[]): number => {
    return adapterTotalNetGenerator.calculateTotalNet(accounts);
};

export const calculateMonthlyExpenses = (transactions: TransactionEntity[]): number => {
    return adapterMonthlyExpensesGenerator.calculateMonthlyExpenses(transactions);
};

export const calculateMonthlyIncome = (transactions: TransactionEntity[]): number => {
    return adapterMonthlyIncomeGenerator.calculateMonthlyIncome(transactions);
};
