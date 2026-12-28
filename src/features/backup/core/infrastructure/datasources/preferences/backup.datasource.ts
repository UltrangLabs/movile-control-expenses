import { Preferences } from "@capacitor/preferences";

import { ERROR_MESSAGES } from "src/core/errors/domain/constants/error-messages.constant";
import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { STORAGE_KEYS } from "src/core/common/infrastructure/constants/storage-keys.constant";
import { runExclusiveWrite } from "src/core/common/infrastructure/helpers/exclusive-write.helper";

import type { BackupDatasource } from "src/features/backup/core/domain/datasources/backup.datasource";
import { BACKUP_VERSION, BackupEntity } from "src/features/backup/core/domain/entities/backup.entity";
import type { BackupReaders } from "src/features/backup/core/domain/types/backup-readers.type";

interface StoredValue {
    key: string;
    value: string | null;
}

export class BackupDataSourcePreferences implements BackupDatasource {
    public constructor(private readonly readers: BackupReaders) {}

    public async createBackup(): Promise<BackupEntity> {
        const [accounts, categories, transactions, budget, currency] = await Promise.all([
            this.readers.readAccounts(),
            this.readers.readCategories(),
            this.readers.readTransactions(),
            this.readers.readBudget(),
            this.readers.readCurrency(),
        ]);

        return new BackupEntity({
            version: BACKUP_VERSION,
            createdAt: new Date(),
            accounts,
            categories,
            transactions,
            budget: budget.amount,
            currency,
        });
    }

    public async restoreBackup(backup: BackupEntity): Promise<void> {
        const { accounts, categories, transactions, budget, currency } = backup;

        await this.replaceValues(
            [
                { key: STORAGE_KEYS.ACCOUNTS, value: JSON.stringify(accounts) },
                { key: STORAGE_KEYS.CATEGORIES, value: JSON.stringify(categories) },
                { key: STORAGE_KEYS.TRANSACTIONS, value: JSON.stringify(transactions) },
                { key: STORAGE_KEYS.BUDGET, value: JSON.stringify(budget) },
                // Without a currency in the backup, the current one stays
                ...(currency ? [{ key: STORAGE_KEYS.CURRENCY, value: currency }] : []),
            ],
            "No se pudo restaurar el respaldo. Tus datos no cambiaron.",
        );
    }

    public async deleteData(): Promise<void> {
        const keys = Object.values(STORAGE_KEYS).filter((key) => key !== STORAGE_KEYS.CURRENCY);

        await this.replaceValues(
            keys.map((key) => ({ key, value: null })),
            "No se pudieron borrar tus datos. No cambió nada.",
        );
    }

    private async replaceValues(values: StoredValue[], errorMessage: string): Promise<void> {
        await runExclusiveWrite(async () => {
            const previousValues = await this.readStoredValues();

            try {
                await this.writeValues(values);
            } catch {
                await this.recoverValues(previousValues);

                throw CustomError.internalServer({ message: errorMessage, path: "replaceValues" });
            }
        });
    }

    /** If this also fails, saying that nothing changed would be false. */
    private async recoverValues(values: StoredValue[]): Promise<void> {
        try {
            await this.writeValues(values);
        } catch {
            throw CustomError.internalServer({ message: ERROR_MESSAGES.INCOMPLETE_CHANGE, path: "recoverValues" });
        }
    }

    private async readStoredValues(): Promise<StoredValue[]> {
        return await Promise.all(
            Object.values(STORAGE_KEYS).map(async (key) => ({ key, value: (await Preferences.get({ key })).value })),
        );
    }

    private async writeValues(values: StoredValue[]): Promise<void> {
        for (const { key, value } of values) {
            if (value === null) {
                await Preferences.remove({ key });
            } else {
                await Preferences.set({ key, value });
            }
        }
    }
}
