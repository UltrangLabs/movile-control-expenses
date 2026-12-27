import { createValidator } from "src/core/adapters/validators/di/validator.dependencies";

import { AccountZodValidatorContainer } from "src/features/accounts/core/application/validators/account/account-container.validator";

export const validatorAccountFeatureContainer = new AccountZodValidatorContainer(createValidator).generateAccountValidators();
