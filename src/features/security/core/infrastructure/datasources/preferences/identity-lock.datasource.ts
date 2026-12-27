import { Preferences } from "@capacitor/preferences";

import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import type { IdentityLockDatasource } from "src/features/security/core/domain/datasources/identity-lock.datasource";

const ENABLED_VALUE = "true";

/** Only saves whether the option is on. */
export class IdentityLockDataSourcePreferences implements IdentityLockDatasource {
    /** Outside STORAGE_KEYS: restoring a backup must not change the security of the device. */
    private readonly storageKey = "identityLock";

    public async getIsEnabled(): Promise<boolean> {
        const { value } = await Preferences.get({ key: this.storageKey });

        return value === ENABLED_VALUE;
    }

    public async saveIsEnabled(isEnabled: boolean): Promise<void> {
        try {
            await Preferences.set({ key: this.storageKey, value: String(isEnabled) });
        } catch {
            throw CustomError.internalServer({
                message: "No se pudo guardar el cambio. Inténtalo de nuevo.",
                path: "saveIsEnabled",
            });
        }
    }
}
