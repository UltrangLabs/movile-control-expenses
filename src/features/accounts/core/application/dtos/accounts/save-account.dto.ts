import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";

import type { AccountIcon } from "src/features/accounts/core/domain/enums/account-icon.enum";
import type { AccountType } from "src/features/accounts/core/domain/enums/account-type.enum";

/** Creating and editing an account require the same data. */
export interface SaveAccountDto {
    name: string;
    type: AccountType;
    icon: AccountIcon;
    initialBalance: number;
}

export class SaveAccountDtoImpl implements SaveAccountDto {
    public readonly name: string;
    public readonly type: AccountType;
    public readonly icon: AccountIcon;
    public readonly initialBalance: number;

    private constructor(props: SaveAccountDto) {
        const { name, type, icon, initialBalance } = props;

        this.name = name;
        this.type = type;
        this.icon = icon;
        this.initialBalance = initialBalance;
    }

    public static create(data: unknown, validator: EntityValidator<SaveAccountDto>): SaveAccountDto {
        const { name, type, icon, initialBalance } = validator.validate(data);

        return new SaveAccountDtoImpl({ name, type, icon, initialBalance });
    }
}
