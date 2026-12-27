import { createValidator } from "src/core/adapters/validators/di/validator.dependencies";

import { BackupZodValidatorContainer } from "src/features/backup/core/application/validators/backup/backup-container.validator";

export const validatorBackupFeatureContainer = new BackupZodValidatorContainer(createValidator).generateBackupValidators();
