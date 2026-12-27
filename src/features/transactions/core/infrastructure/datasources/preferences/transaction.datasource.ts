import { Preferences } from "@capacitor/preferences";

import type { UUIDHelper } from "src/core/common/domain/types/uuid.type";
import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { STORAGE_KEYS } from "src/core/common/infrastructure/constants/storage-keys.constant";
import { runExclusiveWrite } from "src/core/common/infrastructure/helpers/exclusive-write.helper";

import { TransactionDataSource } from "src/features/transactions/core/domain/datasources/transaction.datasource";
import { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import type { TransactionFilters } from "src/features/transactions/core/domain/types/transaction-filters.type";

import type { TransactionMapper } from "src/features/transactions/core/infrastructure/mappers/transaction.mapper";

import type { CreateTransactionDto } from "src/features/transactions/core/application/dtos/transactions/create-transaction.dto";
import type { UpdateTransactionDto } from "src/features/transactions/core/application/dtos/transactions/update-transaction.dto";

export class TransactionDataSourcePreferences implements TransactionDataSource {
    private readonly storageKey = STORAGE_KEYS.TRANSACTIONS;

    public constructor(
        private readonly transactionMapper: TransactionMapper,
        private readonly generatorUUID: UUIDHelper,
    ) {}

    public async getTransactionsById(id: string): Promise<TransactionEntity> {
        const { value } = await Preferences.get({ key: this.storageKey });
        const rawData: Record<string, unknown>[] = value ? JSON.parse(value) : [];

        const rawTransaction = rawData.find((transaction) => transaction.id === id);
        if (!rawTransaction)
            throw CustomError.notFound({
                message: "La transacción ya no existe",
                path: "search transaction",
            });

        return this.transactionMapper.toEntity(rawTransaction);
    }

    public async getTransactions(): Promise<TransactionEntity[]> {
        const { value } = await Preferences.get({ key: this.storageKey });
        const rawData = value ? JSON.parse(value) : [];
        return this.transactionMapper.toArrayEntities(rawData);
    }

    public async getFilteredTransactions({ type, categoryId }: TransactionFilters): Promise<TransactionEntity[]> {
        const transactions = await this.getTransactions();

        return transactions
            .filter((transaction) => {
                const hasType = !type || transaction.type === type;
                const hasCategory = !categoryId || transaction.categoryId === categoryId;

                return hasType && hasCategory;
            })
            .toSorted((first, second) => second.date.getTime() - first.date.getTime());
    }

    public async saveTransaction(transaction: TransactionEntity): Promise<void> {
        return await runExclusiveWrite(async () => {
            try {
                const transactions = await this.getTransactions();
                const index = transactions.findIndex((t) => t.id === transaction.id);

                const newTransaction = new TransactionEntity({
                    id: transaction.id,
                    type: transaction.type,
                    amount: transaction.amount,
                    categoryId: transaction.categoryId,
                    description: transaction.description,
                    accountId: transaction.accountId,
                    date: transaction.date,
                });

                if (index !== -1) {
                    transactions[index] = newTransaction;
                } else {
                    transactions.push(newTransaction);
                }

                await Preferences.set({
                    key: this.storageKey,
                    value: JSON.stringify(transactions),
                });
            } catch {
                throw CustomError.internalServer({
                    message: "No se pudo guardar la transacción",
                    path: "saveTransaction",
                });
            }
        });
    }

    public async createTransaction(dto: CreateTransactionDto): Promise<TransactionEntity> {
        const newTransaction = new TransactionEntity({
            id: this.generatorUUID(),
            type: dto.type,
            amount: dto.amount,
            categoryId: dto.categoryId,
            description: dto.description,
            accountId: dto.accountId,
            date: dto.date,
        });

        return newTransaction;
    }

    public async updateTransaction(id: string, dto: UpdateTransactionDto): Promise<TransactionEntity> {
        const updatedTransaction = new TransactionEntity({
            id,
            type: dto.type,
            amount: dto.amount,
            categoryId: dto.categoryId,
            description: dto.description,
            accountId: dto.accountId,
            date: dto.date,
        });

        return updatedTransaction;
    }

    public async replaceCategory(categoryId: string, replacementId: string): Promise<void> {
        return await runExclusiveWrite(async () => {
            const transactions = await this.getTransactions();
            const updatedTransactions = transactions.map((transaction) => {
                return transaction.categoryId === categoryId
                    ? new TransactionEntity({ ...transaction, categoryId: replacementId })
                    : transaction;
            });

            await Preferences.set({ key: this.storageKey, value: JSON.stringify(updatedTransactions) });
        });
    }

    public async deleteTransaction(id: string): Promise<void> {
        return await runExclusiveWrite(async () => {
            const transactions = await this.getTransactions();
            const filtered = transactions.filter((exp) => exp.id !== id);
            await Preferences.set({
                key: this.storageKey,
                value: JSON.stringify(filtered),
            });
        });
    }
}
