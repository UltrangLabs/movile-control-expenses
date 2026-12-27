import type { BackupEntity } from "src/features/backup/core/domain/entities/backup.entity";
import type { BackupRepository } from "src/features/backup/core/domain/repositories/backup.repository";

export class RestoreBackupUseCase {
    public constructor(private readonly backupRepository: BackupRepository) {}

    /** The backup must come from ReadBackupUseCase, which validates it. */
    public async execute(backup: BackupEntity): Promise<void> {
        await this.backupRepository.restoreBackup(backup);
    }
}
