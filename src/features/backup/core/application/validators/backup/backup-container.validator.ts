import type { ValidatorCreator } from "src/core/adapters/validators/domain/interfaces/strategies/validators-strategy.interface";

import type { BackupDto } from "src/features/backup/core/application/dtos/backup/backup.dto";
import type { BackupValidatorContainer } from "src/features/backup/core/application/validators/backup/interfaces/container-response.interface";
import type { GenerateValidatorBackupContainer } from "src/features/backup/core/application/validators/backup/interfaces/generate-container.interface";
import { BackupValidateSchema } from "src/features/backup/core/application/validators/backup/schemas/backup.schema";

export class BackupZodValidatorContainer implements GenerateValidatorBackupContainer {
    public constructor(private readonly validatorCreator: ValidatorCreator) {}

    public generateBackupValidators(): BackupValidatorContainer {
        return {
            backupValidator: this.validatorCreator<BackupDto>(BackupValidateSchema),
        };
    }
}
