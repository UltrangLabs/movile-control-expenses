import type { BackupEntity } from "src/features/backup/core/domain/entities/backup.entity";

export abstract class BackupDatasource {
    /** Copies the current data of the app. */
    public abstract createBackup(): Promise<BackupEntity>;
    /** Replaces all the data. If something fails, the previous data stays as it was. */
    public abstract restoreBackup(backup: BackupEntity): Promise<void>;
    /** Deletes all the data except the currency. If something fails, the data stays as it was. */
    public abstract deleteData(): Promise<void>;
}
