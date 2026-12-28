import type { ReadNotificationsRepository } from "src/features/notifications/core/domain/repositories/read-notifications.repository";

export class GetReadNotificationsUseCase {
    public constructor(private readonly readNotificationsRepository: ReadNotificationsRepository) {}

    public async execute(): Promise<string[]> {
        return await this.readNotificationsRepository.getReadIds();
    }
}
