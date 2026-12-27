import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";

import type { SaveAccountDto } from "src/features/accounts/core/application/dtos/accounts/save-account.dto";

export interface AccountsRepository {
    getAccounts(): Promise<AccountEntity[]>;
    createAccount(accountDto: SaveAccountDto): Promise<AccountEntity>;
    updateAccount(id: string, accountDto: SaveAccountDto): Promise<AccountEntity>;
    deleteAccount(id: string): Promise<void>;
}
