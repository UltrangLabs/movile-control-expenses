import type { BackupValidatorContainer } from "src/features/backup/core/application/validators/backup/interfaces/container-response.interface";

export abstract class GenerateValidatorBackupContainer {
    public abstract generateBackupValidators(): BackupValidatorContainer;
}
