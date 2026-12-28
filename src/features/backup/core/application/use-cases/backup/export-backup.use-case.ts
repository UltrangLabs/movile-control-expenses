import type { BackupCipher } from "src/features/backup/core/domain/interfaces/backup-cipher.interface";
import type { BackupRepository } from "src/features/backup/core/domain/repositories/backup.repository";

const DATE_PART_LENGTH = 2;

export class ExportBackupUseCase {
    public constructor(
        private readonly backupRepository: BackupRepository,
        private readonly backupCipher: BackupCipher,
    ) {}

    /** Returns the place where the file was saved. */
    public async execute(): Promise<string> {
        const backup = await this.backupRepository.createBackup();

        const content = await this.backupCipher.encrypt(JSON.stringify(backup));

        return await this.backupRepository.saveFile(this.createFileName(backup.createdAt), content);
    }

    /** With the local date and time, so two backups never share a name. */
    private createFileName(date: Date): string {
        const day = [date.getFullYear(), date.getMonth() + 1, date.getDate()];
        const time = [date.getHours(), date.getMinutes(), date.getSeconds()];
        const [dayLabel, timeLabel] = [day, time].map((parts) => {
            return parts.map((part) => String(part).padStart(DATE_PART_LENGTH, "0")).join("-");
        });

        return `pocketcap-respaldo-${dayLabel}_${timeLabel}.json`;
    }
}
