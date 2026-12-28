import { Capacitor } from "@capacitor/core";

import { envs } from "src/core/config/domain/envs.config";

import { AesBackupCipherAdapter } from "src/features/backup/core/infrastructure/adapters/aes-backup-cipher.adapter";
import { BrowserBackupFileDataSource } from "src/features/backup/core/infrastructure/datasources/files/browser-backup-file.datasource";
import { NativeBackupFileDataSource } from "src/features/backup/core/infrastructure/datasources/files/native-backup-file.datasource";
import { BackupDataSourcePreferences } from "src/features/backup/core/infrastructure/datasources/preferences/backup.datasource";
import { BackupRepositoryImpl } from "src/features/backup/core/infrastructure/repositories/backup.repository";

import { BackupDtoFactoryImpl } from "src/features/backup/core/application/factories/backup-dto.factory";
import { DeleteDataUseCase } from "src/features/backup/core/application/use-cases/backup/delete-data.use-case";
import { ExportBackupUseCase } from "src/features/backup/core/application/use-cases/backup/export-backup.use-case";
import { ReadBackupUseCase } from "src/features/backup/core/application/use-cases/backup/read-backup.use-case";
import { RestoreBackupUseCase } from "src/features/backup/core/application/use-cases/backup/restore-backup.use-case";

import { ExecuteGetAccountsUseCase } from "src/features/accounts/core/di/account.dependency";
import { validatorBackupFeatureContainer } from "src/features/backup/core/di/backup-validators.dependency";
import { ExecuteMarkNotificationsReadUseCase } from "src/features/notifications/core/di/notification.dependency";
import { ExecuteGetCurrencyUseCase } from "src/features/settings/core/di/settings.dependency";
import {
    ExecuteGetBudgetUseCase,
    ExecuteGetCategoriesUseCase,
    ExecuteGetTransactionsUseCase,
} from "src/features/transactions/core/di/transaction.dependency";

//* DataSources
const backupDataSource = new BackupDataSourcePreferences({
    readAccounts: ExecuteGetAccountsUseCase,
    readCategories: ExecuteGetCategoriesUseCase,
    readTransactions: ExecuteGetTransactionsUseCase,
    readBudget: ExecuteGetBudgetUseCase,
    readCurrency: ExecuteGetCurrencyUseCase,
});
const backupFileDataSource = Capacitor.isNativePlatform() ? new NativeBackupFileDataSource() : new BrowserBackupFileDataSource();

//* Repositories
const backupRepository = new BackupRepositoryImpl(backupDataSource, backupFileDataSource);

//* Adapters
const backupCipher = new AesBackupCipherAdapter(envs.seedWord);

//* Factories
const backupDtoFactory = new BackupDtoFactoryImpl(validatorBackupFeatureContainer.backupValidator);

//* Use Cases
const exportBackupUseCase = new ExportBackupUseCase(backupRepository, backupCipher);
const readBackupUseCase = new ReadBackupUseCase(backupDtoFactory, backupCipher);
const restoreBackupUseCase = new RestoreBackupUseCase(backupRepository);
const deleteDataUseCase = new DeleteDataUseCase(backupRepository, () => ExecuteMarkNotificationsReadUseCase([]));

//* Use Cases Actions
export const ExecuteExportBackupUseCase = exportBackupUseCase.execute.bind(exportBackupUseCase);
export const ExecuteReadBackupUseCase = readBackupUseCase.execute.bind(readBackupUseCase);
export const ExecuteRestoreBackupUseCase = restoreBackupUseCase.execute.bind(restoreBackupUseCase);
export const ExecuteDeleteDataUseCase = deleteDataUseCase.execute.bind(deleteDataUseCase);
