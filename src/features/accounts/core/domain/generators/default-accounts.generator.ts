import type { UUIDHelper } from "src/core/common/domain/types/uuid.type";

import { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import { ACCOUNT_ICON } from "src/features/accounts/core/domain/enums/account-icon.enum";
import { ACCOUNT_TYPE } from "src/features/accounts/core/domain/enums/account-type.enum";

export interface DefaultAccountsGenerator {
    create(): AccountEntity[];
}

export class DefaultAccountsGeneratorImpl implements DefaultAccountsGenerator {
    public constructor(private readonly uuidGenerator: UUIDHelper) {}

    public create(): AccountEntity[] {
        return [
            new AccountEntity({
                id: this.uuidGenerator(),
                name: "Efectivo",
                type: ACCOUNT_TYPE.CASH,
                icon: ACCOUNT_ICON.CASH,
                initialBalance: 0,
            }),
        ];
    }
}
