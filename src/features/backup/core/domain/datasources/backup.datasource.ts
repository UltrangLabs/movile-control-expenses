import type { BackupEntity } from "src/features/backup/core/domain/entities/backup.entity";

export abstract class BackupDatasource {
    /** Copies the current data of the app. */
    public abstract createBackup(): Promise<BackupEntity>;
    /** Replaces all the data. If something fails, the previous data stays as it was. */
    public abstract restoreBackup(backup: BackupEntity): Promise<void>;
}
