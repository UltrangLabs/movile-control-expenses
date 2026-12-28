import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { BACKUP_VERSION, BackupEntity } from "src/features/backup/core/domain/entities/backup.entity";
import type { BackupCipher } from "src/features/backup/core/domain/interfaces/backup-cipher.interface";

import type { BackupDtoFactory } from "src/features/backup/core/application/factories/interfaces/backup-dto-factory.interface";

// Room for tens of thousands of transactions
const MAX_FILE_BYTES = 20_000_000;

/** What the use case needs from the chosen file. */
interface BackupFile {
    size: number;
    text: () => Promise<string>;
}

/** Checks the whole file without changing any data, so the user can decide with its details in view. */
export class ReadBackupUseCase {
    public constructor(
        private readonly backupDtoFactory: BackupDtoFactory,
        private readonly backupCipher: BackupCipher,
    ) {}

    public async execute(file: BackupFile): Promise<BackupEntity> {
        // Checked before reading it, because a huge file could close the app
        if (file.size > MAX_FILE_BYTES) {
            throw this.createInvalidFileError();
        }

        const rawBackup = await this.readContent(await file.text());

        if (this.checkIsNewerVersion(rawBackup)) {
            throw CustomError.conflict({
                message: "Este respaldo es de una versión más nueva de la app. Actualízala para restaurarlo.",
                path: "version",
            });
        }

        try {
            return new BackupEntity(this.backupDtoFactory.createBackupDto(rawBackup));
        } catch {
            throw this.createInvalidFileError();
        }
    }

    private async readContent(content: string): Promise<unknown> {
        try {
            const rawBackup: unknown = JSON.parse(content);

            // The backups created before the encryption have the version in view
            if (typeof rawBackup === "object" && rawBackup !== null && "version" in rawBackup) {
                return rawBackup;
            }

            return JSON.parse(await this.backupCipher.decrypt(content));
        } catch {
            throw this.createInvalidFileError();
        }
    }

    private checkIsNewerVersion(rawBackup: unknown): boolean {
        if (typeof rawBackup !== "object" || rawBackup === null || !("version" in rawBackup)) {
            return false;
        }

        return typeof rawBackup.version === "number" && rawBackup.version > BACKUP_VERSION;
    }

    private createInvalidFileError(): CustomError {
        const message = "El archivo no es un respaldo válido de PocketCap o está dañado. Tus datos no cambiaron.";

        return CustomError.badRequest({ payload: [{ message, path: "file" }], path: "file" });
    }
}
