import { Directory, Encoding, Filesystem } from "@capacitor/filesystem";
import { Share } from "@capacitor/share";

import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import type { BackupFileDatasource } from "src/features/backup/core/domain/datasources/backup-file.datasource";

export class NativeBackupFileDataSource implements BackupFileDatasource {
    public async saveFile(fileName: string, content: string): Promise<string> {
        const uri = await this.writeFile(fileName, content);

        try {
            await Share.share({ title: fileName, files: [uri] });
        } catch {
            // Closing the share window is also reported as an error, and the file is already saved
        }

        return `Documentos/${fileName}`;
    }

    private async writeFile(fileName: string, content: string): Promise<string> {
        try {
            const { uri } = await Filesystem.writeFile({
                path: fileName,
                data: content,
                directory: Directory.Documents,
                encoding: Encoding.UTF8,
                recursive: true,
            });

            return uri;
        } catch {
            throw CustomError.internalServer({
                message: "No se pudo guardar el respaldo. Revisa el permiso de archivos y el espacio libre.",
                path: "saveFile",
            });
        }
    }
}
