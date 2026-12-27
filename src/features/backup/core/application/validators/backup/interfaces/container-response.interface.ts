import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";

import type { BackupDto } from "src/features/backup/core/application/dtos/backup/backup.dto";

export interface BackupValidatorContainer {
    backupValidator: EntityValidator<BackupDto>;
}
