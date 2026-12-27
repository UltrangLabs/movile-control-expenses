import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";

import { type BackupDto, BackupDtoImpl } from "src/features/backup/core/application/dtos/backup/backup.dto";
import type { BackupDtoFactory } from "src/features/backup/core/application/factories/interfaces/backup-dto-factory.interface";

export class BackupDtoFactoryImpl implements BackupDtoFactory {
    public constructor(private readonly backupValidator: EntityValidator<BackupDto>) {}

    public createBackupDto(rawData: unknown): BackupDto {
        return BackupDtoImpl.create(rawData, this.backupValidator);
    }
}
