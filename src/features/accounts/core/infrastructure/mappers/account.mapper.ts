import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import { ACCOUNT_ICON } from "src/features/accounts/core/domain/enums/account-icon.enum";
import { ACCOUNT_TYPE, type AccountType } from "src/features/accounts/core/domain/enums/account-type.enum";

const TYPES_BY_ICON = new Map<string, AccountType>([
    [ACCOUNT_ICON.BANK, ACCOUNT_TYPE.BANK],
    [ACCOUNT_ICON.SAVINGS, ACCOUNT_TYPE.BANK],
    [ACCOUNT_ICON.CARD, ACCOUNT_TYPE.CARD],
]);

export class AccountMapper {
    public toArrayEntities(objects: unknown[]): AccountEntity[] {
        return objects.map((object) => this.toEntity(object));
    }

    public toEntity(object: unknown): AccountEntity {
        // Accounts saved before having a type only store "balance"
        const { id, name, type, icon, balance, initialBalance = balance } = object as Record<string, unknown>;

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

        return new AccountEntity({ id, name, type: this.toAccountType(type, icon), icon, initialBalance });
    }

    private toAccountType(type: unknown, icon: string): AccountType {
        const knownType = Object.values(ACCOUNT_TYPE).find((accountType) => accountType === type);

        return knownType ?? TYPES_BY_ICON.get(icon) ?? ACCOUNT_TYPE.CASH;
    }

    private createInvalidFieldError(path: string): CustomError {
        return CustomError.badRequest({ payload: [{ message: "Hay una cuenta con datos dañados", path }], path });
    }
}
