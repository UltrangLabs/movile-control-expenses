import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { BACKUP_VERSION, BackupEntity } from "src/features/backup/core/domain/entities/backup.entity";

import type { BackupDtoFactory } from "src/features/backup/core/application/factories/interfaces/backup-dto-factory.interface";

/** Checks the whole file without changing any data, so the user can decide with its details in view. */
export class ReadBackupUseCase {
    public constructor(private readonly backupDtoFactory: BackupDtoFactory) {}

    public async execute(content: string): Promise<BackupEntity> {
        const rawBackup = this.parseContent(content);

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

    private parseContent(content: string): unknown {
        try {
            return JSON.parse(content);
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
