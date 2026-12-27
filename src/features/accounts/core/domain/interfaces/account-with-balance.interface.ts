import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";

export interface AccountWithBalance extends AccountEntity {
    /** Initial balance plus the transactions of the account. It is never stored. */
    readonly balance: number;
}
