import { Preferences } from "@capacitor/preferences";

import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import type { TermsDatasource } from "src/features/legal/core/domain/datasources/terms.datasource";
import type { TermsAcceptanceEntity } from "src/features/legal/core/domain/entities/terms-acceptance.entity";

import type { TermsAcceptanceMapper } from "src/features/legal/core/infrastructure/mappers/terms-acceptance.mapper";

export class TermsDataSourcePreferences implements TermsDatasource {
    /** Outside STORAGE_KEYS: a backup must not accept the terms on another device. */
    private readonly storageKey = "termsAcceptance";

    public constructor(private readonly termsAcceptanceMapper: TermsAcceptanceMapper) {}

    public async getAcceptance(): Promise<TermsAcceptanceEntity | null> {
        const { value } = await Preferences.get({ key: this.storageKey });

        return value ? this.termsAcceptanceMapper.toEntity(this.parseValue(value)) : null;
    }

    public async saveAcceptance(acceptance: TermsAcceptanceEntity): Promise<void> {
        try {
            await Preferences.set({ key: this.storageKey, value: JSON.stringify(acceptance) });
        } catch {
            throw CustomError.internalServer({
                message: "No se pudo guardar tu respuesta. Inténtalo de nuevo.",
                path: "saveAcceptance",
            });
        }
    }

    private parseValue(value: string): unknown {
        try {
            return JSON.parse(value);
        } catch {
            return null;
        }
    }
}
