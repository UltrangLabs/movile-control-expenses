import { Preferences } from "@capacitor/preferences";

import type { UUIDHelper } from "src/core/common/domain/types/uuid.type";
import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { STORAGE_KEYS } from "src/core/common/infrastructure/constants/storage-keys.constant";

import type { AccountDatasource } from "src/features/accounts/core/domain/datasources/account.datasource";
import { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import type { DefaultAccountsGenerator } from "src/features/accounts/core/domain/generators/default-accounts.generator";

import type { AccountMapper } from "src/features/accounts/core/infrastructure/mappers/account.mapper";

import type { SaveAccountDto } from "src/features/accounts/core/application/dtos/accounts/save-account.dto";

export class AccountDataSourcePreferences implements AccountDatasource {
    private readonly storageKey = STORAGE_KEYS.ACCOUNTS;

    public constructor(
        private readonly defaultAccountsGenerator: DefaultAccountsGenerator,
        private readonly accountMapper: AccountMapper,
        private readonly uuidGenerator: UUIDHelper,
    ) {}

    public async getAccounts(): Promise<AccountEntity[]> {
        const { value } = await Preferences.get({ key: this.storageKey });

        if (value) {
            const rawAccounts = JSON.parse(value) as unknown[];
            return this.accountMapper.toArrayEntities(rawAccounts);
        }

        const defaultAccounts = this.defaultAccountsGenerator.create();
        await this.saveAccounts(defaultAccounts);

        return defaultAccounts;
    }

    public async createAccount(accountDto: SaveAccountDto): Promise<AccountEntity> {
        const accounts = await this.getAccounts();
        const newAccount = new AccountEntity({ id: this.uuidGenerator(), ...accountDto });

        await this.saveAccounts([...accounts, newAccount]);

        return newAccount;
    }

    public async updateAccount(id: string, accountDto: SaveAccountDto): Promise<AccountEntity> {
        const accounts = await this.getAccounts();
        this.validateExistence(accounts, id);

        const updatedAccount = new AccountEntity({ id, ...accountDto });
        await this.saveAccounts(accounts.map((account) => (account.id === id ? updatedAccount : account)));

        return updatedAccount;
    }

    public async deleteAccount(id: string): Promise<void> {
        const accounts = await this.getAccounts();
        this.validateExistence(accounts, id);

        await this.saveAccounts(accounts.filter((account) => account.id !== id));
    }

    private validateExistence(accounts: AccountEntity[], id: string): void {
        if (!accounts.some((account) => account.id === id)) {
            throw CustomError.notFound({ message: "La cuenta ya no existe", path: "id" });
        }
    }

    private async saveAccounts(accounts: AccountEntity[]): Promise<void> {
        await Preferences.set({ key: this.storageKey, value: JSON.stringify(accounts) });
    }
}
