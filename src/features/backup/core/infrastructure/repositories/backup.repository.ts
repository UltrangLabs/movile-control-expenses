import type { BackupDatasource } from "src/features/backup/core/domain/datasources/backup.datasource";
import type { BackupFileDatasource } from "src/features/backup/core/domain/datasources/backup-file.datasource";
import type { BackupEntity } from "src/features/backup/core/domain/entities/backup.entity";
import type { BackupRepository } from "src/features/backup/core/domain/repositories/backup.repository";

export class BackupRepositoryImpl implements BackupRepository {
    public constructor(
        private readonly backupDatasource: BackupDatasource,
        private readonly backupFileDatasource: BackupFileDatasource,
    ) {}

    public createBackup(): Promise<BackupEntity> {
        return this.backupDatasource.createBackup();
    }

    public restoreBackup(backup: BackupEntity): Promise<void> {
        return this.backupDatasource.restoreBackup(backup);
    }

    public deleteData(): Promise<void> {
        return this.backupDatasource.deleteData();
    }

    public saveFile(fileName: string, content: string): Promise<string> {
        return this.backupFileDatasource.saveFile(fileName, content);
    }
}
