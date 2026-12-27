import type { BackupDto } from "src/features/backup/core/application/dtos/backup/backup.dto";

export interface BackupDtoFactory {
    createBackupDto(rawData: unknown): BackupDto;
}
