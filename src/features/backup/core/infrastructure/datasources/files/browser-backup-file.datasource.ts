import type { BackupFileDatasource } from "src/features/backup/core/domain/datasources/backup-file.datasource";

export class BrowserBackupFileDataSource implements BackupFileDatasource {
    public async saveFile(fileName: string, content: string): Promise<string> {
        const url = URL.createObjectURL(new Blob([content], { type: "application/json" }));
        const link = document.createElement("a");

        link.href = url;
        link.download = fileName;
        link.click();
        URL.revokeObjectURL(url);

        return `Descargas/${fileName}`;
    }
}
