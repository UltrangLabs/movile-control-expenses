import { Preferences } from "@capacitor/preferences";

import type { CurrencyCode } from "src/core/adapters/format/domain/constants/currency.constant";

import { STORAGE_KEYS } from "src/core/common/infrastructure/constants/storage-keys.constant";
import { runExclusiveWrite } from "src/core/common/infrastructure/helpers/exclusive-write.helper";

import type { CurrencyDatasource } from "src/features/settings/core/domain/datasources/currency.datasource";
import { checkIsCurrencyCode } from "src/features/settings/core/domain/helpers/currency-code.helper";

export class CurrencyDataSourcePreferences implements CurrencyDatasource {
    private readonly storageKey = STORAGE_KEYS.CURRENCY;

    public async getCurrency(): Promise<CurrencyCode | null> {
        const { value } = await Preferences.get({ key: this.storageKey });

        // With an unknown value, the user is only asked again
        return checkIsCurrencyCode(value) ? value : null;
    }

    public async saveCurrency(code: CurrencyCode): Promise<void> {
        await runExclusiveWrite(async () => {
            await Preferences.set({ key: this.storageKey, value: code });
        });
    }
}
