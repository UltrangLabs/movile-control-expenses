import type { UUIDHelper } from "src/core/common/domain/types/uuid.type";

import { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import { ACCOUNT_ICON } from "src/features/accounts/core/domain/enums/account-icon.enum";
import { ACCOUNT_TYPE } from "src/features/accounts/core/domain/enums/account-type.enum";

export interface DefaultAccountsGenerator {
    create(): AccountEntity[];
}

export class DefaultAccountsGeneratorImpl implements DefaultAccountsGenerator {
    private readonly cashBalance = 850.0;
    private readonly bankBalance = 3240.5;
    private readonly cardBalance = -720.0;
    private readonly savingsBalance = 5500.0;

    public constructor(private readonly uuidGenerator: UUIDHelper) {}

    public create(): AccountEntity[] {
        return [
            new AccountEntity({
                id: this.uuidGenerator(),
                name: "Efectivo",
                type: ACCOUNT_TYPE.CASH,
                icon: ACCOUNT_ICON.CASH,
                initialBalance: this.cashBalance,
            }),
            new AccountEntity({
                id: this.uuidGenerator(),
                name: "Cuenta Banco",
                type: ACCOUNT_TYPE.BANK,
                icon: ACCOUNT_ICON.BANK,
                initialBalance: this.bankBalance,
            }),
            new AccountEntity({
                id: this.uuidGenerator(),
                name: "Tarjeta de Crédito",
                type: ACCOUNT_TYPE.CARD,
                icon: ACCOUNT_ICON.CARD,
                initialBalance: this.cardBalance,
            }),
            new AccountEntity({
                id: this.uuidGenerator(),
                name: "Ahorros",
                type: ACCOUNT_TYPE.BANK,
                icon: ACCOUNT_ICON.SAVINGS,
                initialBalance: this.savingsBalance,
            }),
        ];
    }
}
