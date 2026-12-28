import type { BackupRepository } from "src/features/backup/core/domain/repositories/backup.repository";
import type { ReadNotificationsCleaner } from "src/features/backup/core/domain/types/read-notifications-cleaner.type";

export class DeleteDataUseCase {
    public constructor(
        private readonly backupRepository: BackupRepository,
        private readonly clearReadNotifications: ReadNotificationsCleaner,
    ) {}

    public async execute(): Promise<void> {
        await this.backupRepository.deleteData();
        await this.clearReadNotifications();
    }
}
