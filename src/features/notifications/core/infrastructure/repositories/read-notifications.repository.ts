import type { ReadNotificationsDatasource } from "src/features/notifications/core/domain/datasources/read-notifications.datasource";
import type { ReadNotificationsRepository } from "src/features/notifications/core/domain/repositories/read-notifications.repository";

export class ReadNotificationsRepositoryImpl implements ReadNotificationsRepository {
    public constructor(private readonly readNotificationsDatasource: ReadNotificationsDatasource) {}

    public getReadIds(): Promise<string[]> {
        return this.readNotificationsDatasource.getReadIds();
    }

    public saveReadIds(ids: string[]): Promise<void> {
        return this.readNotificationsDatasource.saveReadIds(ids);
    }
}
