import type { BackupEntity } from "src/features/backup/core/domain/entities/backup.entity";

export abstract class BackupRepository {
    public abstract createBackup(): Promise<BackupEntity>;
    public abstract restoreBackup(backup: BackupEntity): Promise<void>;
    public abstract deleteData(): Promise<void>;
    public abstract saveFile(fileName: string, content: string): Promise<string>;
}
