import { Preferences } from "@capacitor/preferences";

import type { ReadNotificationsDatasource } from "src/features/notifications/core/domain/datasources/read-notifications.datasource";

export class ReadNotificationsDataSourcePreferences implements ReadNotificationsDatasource {
    /** Outside STORAGE_KEYS: what was read on this device is not part of a backup. */
    private readonly storageKey = "readNotifications";

    public async getReadIds(): Promise<string[]> {
        const { value } = await Preferences.get({ key: this.storageKey });

        try {
            const ids: unknown = JSON.parse(value ?? "[]");

            return Array.isArray(ids) ? ids.filter((id) => typeof id === "string") : [];
        } catch {
            // Damaged data only makes the notices look unread again
            return [];
        }
    }

    public async saveReadIds(ids: string[]): Promise<void> {
        await Preferences.set({ key: this.storageKey, value: JSON.stringify(ids) });
    }
}
