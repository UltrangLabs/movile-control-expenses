import type { CreateTransactionDto } from "src/features/transactions/core/application/dtos/transactions/create-transaction.dto";
import type { UpdateTransactionDto } from "src/features/transactions/core/application/dtos/transactions/update-transaction.dto";

import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";

export interface TransactionValidatorContainer {
    createTransactionValidator: EntityValidator<CreateTransactionDto>;
    updateTransactionValidator: EntityValidator<UpdateTransactionDto>;
}
