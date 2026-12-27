import type { AccountDatasource } from "src/features/accounts/core/domain/datasources/account.datasource";
import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import type { AccountsRepository } from "src/features/accounts/core/domain/repositories/accounts.repository";

import type { SaveAccountDto } from "src/features/accounts/core/application/dtos/accounts/save-account.dto";

export class AccountsRepositoryImpl implements AccountsRepository {
    public constructor(private readonly datasource: AccountDatasource) {}

    public getAccounts(): Promise<AccountEntity[]> {
        return this.datasource.getAccounts();
    }

    public createAccount(accountDto: SaveAccountDto): Promise<AccountEntity> {
        return this.datasource.createAccount(accountDto);
    }

    public updateAccount(id: string, accountDto: SaveAccountDto): Promise<AccountEntity> {
        return this.datasource.updateAccount(id, accountDto);
    }

    public deleteAccount(id: string): Promise<void> {
        return this.datasource.deleteAccount(id);
    }
}
