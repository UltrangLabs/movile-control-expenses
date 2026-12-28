import type { ReadNotificationsRepository } from "src/features/notifications/core/domain/repositories/read-notifications.repository";

export class MarkNotificationsReadUseCase {
    public constructor(private readonly readNotificationsRepository: ReadNotificationsRepository) {}

    /** Pass every current notice: the ids that no longer exist are forgotten, so the list does not grow. */
    public async execute(ids: string[]): Promise<void> {
        await this.readNotificationsRepository.saveReadIds(ids);
    }
}
