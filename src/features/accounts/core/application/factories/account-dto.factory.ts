import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";

import { type SaveAccountDto, SaveAccountDtoImpl } from "src/features/accounts/core/application/dtos/accounts/save-account.dto";
import type { AccountDtoFactory } from "src/features/accounts/core/application/factories/interfaces/account-dto-factory.interface";

export class AccountDtoFactoryImpl implements AccountDtoFactory {
    public constructor(private readonly saveValidator: EntityValidator<SaveAccountDto>) {}

    public createSaveAccountDto(rawData: unknown): SaveAccountDto {
        return SaveAccountDtoImpl.create(rawData, this.saveValidator);
    }
}
