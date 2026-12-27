import type { AccountType } from "src/features/accounts/core/domain/enums/account-type.enum";

interface AccountEntityProps {
    readonly id: string;
    readonly name: string;
    readonly type: AccountType;
    readonly icon: string;
    readonly initialBalance: number;
}

export class AccountEntity {
    public readonly id: string;
    public readonly name: string;
    public readonly type: AccountType;
    public readonly icon: string;
    public readonly initialBalance: number;

    public constructor(props: AccountEntityProps) {
        const { id, name, type, icon, initialBalance } = props;

        this.id = id;
        this.name = name;
        this.type = type;
        this.icon = icon;
        this.initialBalance = initialBalance;
    }
}
