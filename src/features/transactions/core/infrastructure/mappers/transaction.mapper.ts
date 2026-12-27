import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import type { TransactionType } from "src/features/transactions/core/domain/enums/transaction.enum";

export interface TransactionMapper {
    toEntity(rawObject: Record<string, unknown>): TransactionEntity;
    toArrayEntities(rawObjects: Record<string, unknown>[]): TransactionEntity[];
}

export class TransactionMapperImpl implements TransactionMapper {
    public toEntity(rawObject: Record<string, unknown>): TransactionEntity {
        if (typeof rawObject?.accountId !== "string" || !rawObject.accountId) {
            throw CustomError.badRequest({
                payload: [{ message: "Hay una transacción sin cuenta", path: "accountId" }],
                path: "accountId",
            });
        }

        const date = new Date(rawObject.date as string | number | Date);

        // An invalid date would be lost when the list is saved again
        if (Number.isNaN(date.getTime())) {
            throw CustomError.badRequest({
                payload: [{ message: "Hay una transacción con la fecha dañada", path: "date" }],
                path: "date",
            });
        }

        return new TransactionEntity({
            id: rawObject.id as string,
            type: rawObject.type as TransactionType,
            amount: rawObject.amount as number,
            categoryId: rawObject.categoryId as string,
            description: rawObject.description as string,
            accountId: rawObject.accountId,
            date,
        });
    }

    public toArrayEntities(rawObjects: Record<string, unknown>[]): TransactionEntity[] {
        return rawObjects.map((obj) => this.toEntity(obj));
    }
}
