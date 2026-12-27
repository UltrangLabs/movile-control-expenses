import { Preferences } from "@capacitor/preferences";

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
        const [accounts, categories, transactions, budget] = await Promise.all([
            this.readers.readAccounts(),
            this.readers.readCategories(),
            this.readers.readTransactions(),
            this.readers.readBudget(),
        ]);

        return new BackupEntity({
            version: BACKUP_VERSION,
            createdAt: new Date(),
            accounts,
            categories,
            transactions,
            budget: budget.amount,
        });
    }

    public async restoreBackup(backup: BackupEntity): Promise<void> {
        return await runExclusiveWrite(async () => {
            const { accounts, categories, transactions, budget } = backup;
            const previousValues = await this.readStoredValues();

            try {
                await this.writeValues([
                    { key: STORAGE_KEYS.ACCOUNTS, value: JSON.stringify(accounts) },
                    { key: STORAGE_KEYS.CATEGORIES, value: JSON.stringify(categories) },
                    { key: STORAGE_KEYS.TRANSACTIONS, value: JSON.stringify(transactions) },
                    { key: STORAGE_KEYS.BUDGET, value: JSON.stringify(budget) },
                ]);
            } catch {
                await this.writeValues(previousValues);

                throw CustomError.internalServer({
                    message: "No se pudo restaurar el respaldo. Tus datos no cambiaron.",
                    path: "restoreBackup",
                });
            }
        });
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
