import { ERROR_MESSAGES } from "src/core/errors/domain/constants/error-messages.constant";
import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import { ACCOUNT_TYPE } from "src/features/accounts/core/domain/enums/account-type.enum";

export interface AccountMapper {
    toEntity(rawObject: unknown): AccountEntity;
    toArrayEntities(rawObjects: unknown[]): AccountEntity[];
}

export class AccountMapperImpl implements AccountMapper {
    public toArrayEntities(objects: unknown[]): AccountEntity[] {
        return objects.map((object) => this.toEntity(object));
    }

    public toEntity(object: unknown): AccountEntity {
        const { id, name, type, icon, initialBalance } = object as Record<string, unknown>;

        if (!id || typeof id !== "string") {
            throw this.createInvalidFieldError("id");
        }

        if (!name || typeof name !== "string") {
            throw this.createInvalidFieldError("name");
        }

        if (!icon || typeof icon !== "string") {
            throw this.createInvalidFieldError("icon");
        }

        if (typeof initialBalance !== "number") {
            throw this.createInvalidFieldError("initialBalance");
        }

        const accountType = Object.values(ACCOUNT_TYPE).find((knownType) => knownType === type);

        if (!accountType) {
            throw this.createInvalidFieldError("type");
        }

        return new AccountEntity({ id, name, type: accountType, icon, initialBalance });
    }

    private createInvalidFieldError(path: string): CustomError {
        return CustomError.badRequest({ payload: [{ message: ERROR_MESSAGES.DAMAGED_DATA, path }], path });
    }
}
