import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import { checkHasFunds } from "src/features/transactions/core/domain/helpers/available-funds.helper";
import { TransactionRepository } from "src/features/transactions/core/domain/repositories/transaction.repository";
import type { TotalNetReader } from "src/features/transactions/core/domain/types/total-net-reader.type";

import type { TransactionDtoFactory } from "src/features/transactions/core/application/factories/interfaces/transaction-dto-factory.interface";

export class CreateTransactionUseCase {
    public constructor(
        private readonly transactionRepository: TransactionRepository,
        private readonly transactionDtoFactory: TransactionDtoFactory,
        private readonly readTotalNet: TotalNetReader,
    ) {}

    public async execute(rawData: unknown): Promise<TransactionEntity> {
        const dto = this.transactionDtoFactory.createCreateTransactionDto(rawData);

        if (!checkHasFunds({ totalNet: await this.readTotalNet(), type: dto.type, amount: dto.amount })) {
            throw CustomError.conflict({ message: "No tienes suficiente dinero entre todas tus cuentas", path: "amount" });
        }

        const newTransaction = await this.transactionRepository.createTransaction(dto);

        await this.transactionRepository.saveTransaction(newTransaction);

        return newTransaction;
    }
}
