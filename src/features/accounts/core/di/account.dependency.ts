import { uuidHelper } from "src/core/adapters/uuid/di/uuid.dependencies";

import { DefaultAccountsGeneratorImpl } from "src/features/accounts/core/domain/generators/default-accounts.generator";
import type { AccountUsageChecker } from "src/features/accounts/core/domain/types/account-usage-checker.type";

import { AccountDataSourcePreferences } from "src/features/accounts/core/infrastructure/datasources/preferences/accounts.datasource";
import { AccountMapperImpl } from "src/features/accounts/core/infrastructure/mappers/account.mapper";
import { AccountsRepositoryImpl } from "src/features/accounts/core/infrastructure/repositories/accounts.repository";

import { AccountDtoFactoryImpl } from "src/features/accounts/core/application/factories/account-dto.factory";
import { CreateAccountUseCase } from "src/features/accounts/core/application/use-cases/accounts/create-account.use-case";
import { DeleteAccountUseCase } from "src/features/accounts/core/application/use-cases/accounts/delete-account.use-case";
import { GetAccountsUseCase } from "src/features/accounts/core/application/use-cases/accounts/get-accounts.use-case";
import { UpdateAccountUseCase } from "src/features/accounts/core/application/use-cases/accounts/update-account.use-case";

import { validatorAccountFeatureContainer } from "src/features/accounts/core/di/account-validators.dependency";
import { ExecuteGetTransactionsUseCase } from "src/features/transactions/core/di/transaction.dependency";

//* Helpers / Generators / Mappers
const defaultAccountsGenerator = new DefaultAccountsGeneratorImpl(uuidHelper);
const accountMapper = new AccountMapperImpl();

const checkIsAccountInUse: AccountUsageChecker = async (accountId) => {
    const transactions = await ExecuteGetTransactionsUseCase();

    return transactions.some((transaction) => transaction.accountId === accountId);
};

//* DataSources
const accountDataSource = new AccountDataSourcePreferences(defaultAccountsGenerator, accountMapper, uuidHelper);

//* Repositories
const accountsRepository = new AccountsRepositoryImpl(accountDataSource);

//* Factories
const accountDtoFactory = new AccountDtoFactoryImpl(validatorAccountFeatureContainer.saveAccountValidator);

//* Use Cases
const getAccountsUseCase = new GetAccountsUseCase(accountsRepository);
const createAccountUseCase = new CreateAccountUseCase(accountsRepository, accountDtoFactory);
const updateAccountUseCase = new UpdateAccountUseCase(accountsRepository, accountDtoFactory);
const deleteAccountUseCase = new DeleteAccountUseCase(accountsRepository, checkIsAccountInUse);

//* Use Cases Actions
export const ExecuteGetAccountsUseCase = getAccountsUseCase.execute.bind(getAccountsUseCase);
export const ExecuteCreateAccountUseCase = createAccountUseCase.execute.bind(createAccountUseCase);
export const ExecuteUpdateAccountUseCase = updateAccountUseCase.execute.bind(updateAccountUseCase);
export const ExecuteDeleteAccountUseCase = deleteAccountUseCase.execute.bind(deleteAccountUseCase);
