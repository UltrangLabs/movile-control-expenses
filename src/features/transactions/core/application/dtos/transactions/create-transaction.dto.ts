import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";

import { type TransactionType } from "src/features/transactions/core/domain/enums/transaction.enum";

export interface CreateTransactionDto {
    type: TransactionType;
    amount: number;
    categoryId: string;
    description: string;
    accountId: string;
    date: Date;
}

export class CreateTransactionDtoImpl implements CreateTransactionDto {
    public readonly type: TransactionType;
    public readonly amount: number;
    public readonly categoryId: string;
    public readonly description: string;
    public readonly accountId: string;
    public readonly date: Date;

    private constructor(props: CreateTransactionDto) {
        const { type, amount, categoryId, description, accountId, date } = props;

        this.type = type;
        this.amount = amount;
        this.categoryId = categoryId;
        this.description = description;
        this.accountId = accountId;
        this.date = date;
    }

    public static create(data: unknown, validator: EntityValidator<CreateTransactionDto>): CreateTransactionDto {
        const validatedData = validator.validate(data);
        return new CreateTransactionDtoImpl({
            type: validatedData.type,
            amount: validatedData.amount,
            categoryId: validatedData.categoryId,
            description: validatedData.description,
            accountId: validatedData.accountId,
            date: validatedData.date,
        });
    }
}
