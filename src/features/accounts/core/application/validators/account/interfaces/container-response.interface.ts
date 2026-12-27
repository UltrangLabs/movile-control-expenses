import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";

import type { SaveAccountDto } from "src/features/accounts/core/application/dtos/accounts/save-account.dto";

export interface AccountValidatorContainer {
    saveAccountValidator: EntityValidator<SaveAccountDto>;
}
