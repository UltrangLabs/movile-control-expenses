import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import type { AccountsRepository } from "src/features/accounts/core/domain/repositories/accounts.repository";

import type { AccountDtoFactory } from "src/features/accounts/core/application/factories/interfaces/account-dto-factory.interface";

export class CreateAccountUseCase {
    public constructor(
        private readonly repository: AccountsRepository,
        private readonly dtoFactory: AccountDtoFactory,
    ) {}

    public async execute(rawData: unknown): Promise<AccountEntity> {
        const accountDto = this.dtoFactory.createSaveAccountDto(rawData);

        return await this.repository.createAccount(accountDto);
    }
}
