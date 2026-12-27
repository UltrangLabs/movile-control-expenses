import type { ValidatorCreator } from "src/core/adapters/validators/domain/interfaces/strategies/validators-strategy.interface";

import type { SaveAccountDto } from "src/features/accounts/core/application/dtos/accounts/save-account.dto";
import type { AccountValidatorContainer } from "src/features/accounts/core/application/validators/account/interfaces/container-response.interface";
import type { GenerateValidatorAccountContainer } from "src/features/accounts/core/application/validators/account/interfaces/generate-container.interface";
import { SaveAccountValidateSchema } from "src/features/accounts/core/application/validators/account/schemas/save-account.schema";

export class AccountZodValidatorContainer implements GenerateValidatorAccountContainer {
    public constructor(private readonly validatorCreator: ValidatorCreator) {}

    public generateAccountValidators(): AccountValidatorContainer {
        return {
            saveAccountValidator: this.validatorCreator<SaveAccountDto>(SaveAccountValidateSchema),
        };
    }
}
