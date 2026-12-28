import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import { checkHasFunds } from "src/features/transactions/core/domain/helpers/available-funds.helper";
import { TransactionRepository } from "src/features/transactions/core/domain/repositories/transaction.repository";
import type { TotalNetReader } from "src/features/transactions/core/domain/types/total-net-reader.type";

import type { TransactionDtoFactory } from "src/features/transactions/core/application/factories/interfaces/transaction-dto-factory.interface";

export class UpdateTransactionUseCase {
    public constructor(
        private readonly transactionRepository: TransactionRepository,
        private readonly transactionDtoFactory: TransactionDtoFactory,
        private readonly readTotalNet: TotalNetReader,
    ) {}

    public async execute(id: string, rawDto: unknown): Promise<TransactionEntity> {
        const dto = this.transactionDtoFactory.createUpdateTransactionDto(rawDto);

        const searchTransaction = await this.transactionRepository.getTransactionsById(id);

        if (!searchTransaction) {
            throw CustomError.notFound({
                message: "La transacción ya no existe",
                path: "updateTransaction",
            });
        }

        const hasFunds = checkHasFunds({
            totalNet: await this.readTotalNet(),
            type: dto.type,
            amount: dto.amount,
            previous: searchTransaction,
        });

        if (!hasFunds) {
            throw CustomError.conflict({ message: "No tienes suficiente dinero entre todas tus cuentas", path: "amount" });
        }

        const updatedTransaction = await this.transactionRepository.updateTransaction(id, dto);

        await this.transactionRepository.saveTransaction(updatedTransaction);

        return updatedTransaction;
    }
}
