import { calculateTotalNet } from "src/core/adapters/calculations/di/calculations.dependencies";

import type { TotalNetReader } from "src/features/transactions/core/domain/types/total-net-reader.type";

import { CreateTransactionUseCase } from "src/features/transactions/core/application/use-cases/transactions/create-transaction.use-case";
import { UpdateTransactionUseCase } from "src/features/transactions/core/application/use-cases/transactions/update-transaction.use-case";

import { ExecuteGetAccountsUseCase } from "src/features/accounts/core/di/account.dependency";
import {
    ExecuteGetTransactionsUseCase,
    transactionDtoFactory,
    transactionRepository,
} from "src/features/transactions/core/di/transaction.dependency";

// Apart from transaction.dependency, because the accounts already depend on that file

const readTotalNet: TotalNetReader = async () => {
    const [accounts, transactions] = await Promise.all([ExecuteGetAccountsUseCase(), ExecuteGetTransactionsUseCase()]);

    return calculateTotalNet(accounts, transactions);
};

const createTransactionUseCase = new CreateTransactionUseCase(transactionRepository, transactionDtoFactory, readTotalNet);
const updateTransactionUseCase = new UpdateTransactionUseCase(transactionRepository, transactionDtoFactory, readTotalNet);

export const ExecuteCreateTransactionUseCase = createTransactionUseCase.execute.bind(createTransactionUseCase);
export const ExecuteUpdateTransactionUseCase = updateTransactionUseCase.execute.bind(updateTransactionUseCase);
