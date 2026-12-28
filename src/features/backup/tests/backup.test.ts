import { beforeEach, describe, expect, it, vi } from "vitest";

import { AesBackupCipherAdapter } from "src/features/backup/core/infrastructure/adapters/aes-backup-cipher.adapter";

const { storage, failure, files } = vi.hoisted(() => ({
    storage: new Map<string, string>(),
    failure: { key: "", isPermanent: false },
    files: new Map<string, string>(),
}));

vi.mock("@capacitor/preferences", () => ({
    Preferences: {
        get: async ({ key }: { key: string }): Promise<{ value: string | null }> => ({ value: storage.get(key) ?? null }),
        set: async ({ key, value }: { key: string; value: string }): Promise<void> => {
            if (key === failure.key) {
                failure.key = failure.isPermanent ? key : "";
                throw new Error("Storage is full");
            }

            storage.set(key, value);
        },
        remove: async ({ key }: { key: string }): Promise<void> => {
            storage.delete(key);
        },
    },
}));

vi.mock("src/features/backup/core/infrastructure/datasources/files/browser-backup-file.datasource", () => ({
    BrowserBackupFileDataSource: class {
        public async saveFile(fileName: string, content: string): Promise<string> {
            files.set(fileName, content);

            return fileName;
        }
    },
}));

const { ExecuteSaveCurrencyUseCase } = await import("src/features/settings/core/di/settings.dependency");
const { ExecuteDeleteDataUseCase, ExecuteExportBackupUseCase, ExecuteReadBackupUseCase, ExecuteRestoreBackupUseCase } =
    await import("src/features/backup/core/di/backup.dependency");
const { ExecuteCreateAccountUseCase } = await import("src/features/accounts/core/di/account.dependency");
const { ExecuteGetCategoriesUseCase, ExecuteSaveBudgetUseCase, ExecuteSaveCategoryLimitUseCase } =
    await import("src/features/transactions/core/di/transaction.dependency");
const { ExecuteCreateTransactionUseCase } = await import("src/features/transactions/core/di/register-transaction.dependency");

const createAppData = async (): Promise<void> => {
    const account = await ExecuteCreateAccountUseCase({ name: "Visa", type: "card", icon: "💳", initialBalance: -20.5 });
    const [category] = await ExecuteGetCategoriesUseCase();
    await ExecuteCreateAccountUseCase({ name: "Ahorros", type: "bank", icon: "🏦", initialBalance: 100 });
    await ExecuteSaveCategoryLimitUseCase(category.id, { amount: 60.5 });

    await ExecuteSaveCurrencyUseCase("PEN");
    await ExecuteSaveBudgetUseCase({ amount: 500 });
    await ExecuteCreateTransactionUseCase({
        type: "expense",
        amount: 12.34,
        categoryId: category.id,
        description: "Café",
        accountId: account.id,
        date: new Date(2026, 0, 31, 23, 59),
    });
};

const cipher = new AesBackupCipherAdapter("seed-for-tests");

const exportFile = async (): Promise<string> => files.get(await ExecuteExportBackupUseCase()) ?? "";

const exportContent = async (): Promise<string> => await cipher.decrypt(await exportFile());

const createFile = (content: string): File => new File([content], "backup.json");

describe("backup", () => {
    beforeEach(() => {
        storage.clear();
        files.clear();
        failure.key = "";
        failure.isPermanent = false;
    });

    it("leaves the data as it was when the backup was created", async () => {
        await createAppData();
        const content = await exportFile();
        const savedData = new Map(storage);

        await createAppData();
        await ExecuteRestoreBackupUseCase(await ExecuteReadBackupUseCase(createFile(content)));

        expect(new Map(storage)).toEqual(savedData);
    });

    it("can export and restore an app without transactions or budget", async () => {
        const backup = await ExecuteReadBackupUseCase(createFile(await exportContent()));

        await ExecuteRestoreBackupUseCase(backup);

        expect(backup).toMatchObject({ transactions: [], budget: 0 });
    });

    it.each(["accounts", "categories", "transactions", "budget"])(
        "recovers the previous data when saving %s fails",
        async (key) => {
            const backup = await ExecuteReadBackupUseCase(createFile(await exportContent()));
            await createAppData();
            const previousData = new Map(storage);
            failure.key = key;

            await expect(ExecuteRestoreBackupUseCase(backup)).rejects.toThrow("Tus datos no cambiaron");

            expect(new Map(storage)).toEqual(previousData);
        },
    );

    it("rejects files that are not a complete backup", async () => {
        await createAppData();
        const backup = JSON.parse(await exportContent());
        const [transaction] = backup.transactions;
        const invalidContents = [
            "",
            "hola",
            "null",
            "[]",
            "{}",
            JSON.stringify({ ...backup, accounts: undefined }),
            JSON.stringify({ ...backup, accounts: [] }),
            JSON.stringify({ ...backup, categories: [] }),
            JSON.stringify({ ...backup, budget: -1 }),
            JSON.stringify({ ...backup, currency: "XXX" }),
            JSON.stringify({ ...backup, transactions: [transaction, transaction] }),
            JSON.stringify({ ...backup, transactions: [{ ...transaction, amount: "12" }] }),
            JSON.stringify({ ...backup, transactions: [{ ...transaction, amount: 0.333 }] }),
            JSON.stringify({ ...backup, transactions: [{ ...transaction, date: "ayer" }] }),
            JSON.stringify({ ...backup, transactions: [{ ...transaction, description: "a".repeat(1001) }] }),
            JSON.stringify(backup).replace('"budget":500', '"budget":1e999'),
            JSON.stringify({ ...backup, transactions: [{ ...transaction, categoryId: crypto.randomUUID() }] }),
        ];

        for (const content of invalidContents) {
            await expect(ExecuteReadBackupUseCase(createFile(content)), content).rejects.toThrow("no es un respaldo válido");
        }
    });

    it("explains that a backup from a newer version needs an update", async () => {
        const backup = JSON.parse(await exportContent());

        await expect(ExecuteReadBackupUseCase(createFile(JSON.stringify({ ...backup, version: 2 })))).rejects.toThrow(
            "versión más nueva",
        );
    });

    it("rejects a huge file without reading it", async () => {
        const text = vi.fn(async () => "{}");

        await expect(ExecuteReadBackupUseCase({ size: 20_000_001, text })).rejects.toThrow("no es un respaldo válido");
        expect(text).not.toHaveBeenCalled();
    });

    it("ignores the fields that the app does not know", async () => {
        const content = (await exportContent()).replace("{", '{"__proto__":{"isAdmin":true},"script":"x",');
        const backup = await ExecuteReadBackupUseCase(createFile(content));

        expect(backup).not.toHaveProperty("script");
        expect({}).not.toHaveProperty("isAdmin");
    });

    it("restores backups made before the categories had a maximum", async () => {
        await createAppData();
        const content = JSON.parse(await exportContent());
        const categories = content.categories.map((category: object) => ({ ...category, monthlyLimit: undefined }));

        const backup = await ExecuteReadBackupUseCase(createFile(JSON.stringify({ ...content, categories })));

        expect(backup.categories.every(({ monthlyLimit }) => monthlyLimit === null)).toBe(true);
    });

    it("keeps the current currency when the backup has none", async () => {
        const content = JSON.parse(await exportContent());
        await ExecuteSaveCurrencyUseCase("COP");

        const backup = await ExecuteReadBackupUseCase(createFile(JSON.stringify({ ...content, currency: undefined })));
        await ExecuteRestoreBackupUseCase(backup);

        expect(storage.get("currency")).toBe("COP");
    });

    it("deletes all the data but not the preferences", async () => {
        await createAppData();
        storage.set("identityLock", "true");
        storage.set("readNotifications", JSON.stringify(["a"]));

        await ExecuteDeleteDataUseCase();

        expect(Object.fromEntries(storage)).toEqual({ currency: "PEN", identityLock: "true", readNotifications: "[]" });
    });

    it("hides the data, and the same data never gives the same file", async () => {
        await createAppData();
        const [first, second] = [await exportFile(), await exportFile()];

        expect(Object.keys(JSON.parse(first))).toEqual(["salt", "iv", "data"]);
        expect(first).not.toMatch(/Visa|Ahorros|12\.34/);
        expect(first).not.toBe(second);
    });

    it("rejects an encrypted file that was changed or that has another seed", async () => {
        const { data, ...rest } = JSON.parse(await exportFile());
        const changedData = `${data.startsWith("A") ? "B" : "A"}${data.slice(1)}`;
        const invalidContents = [
            JSON.stringify({ ...rest, data: changedData }),
            JSON.stringify({ ...rest, data: "no es base64" }),
            JSON.stringify({ data }),
            await new AesBackupCipherAdapter("another-seed").encrypt(await exportContent()),
        ];

        for (const content of invalidContents) {
            await expect(ExecuteReadBackupUseCase(createFile(content)), content).rejects.toThrow("no es un respaldo válido");
        }
    });

    it("encrypts and reads large backups", async () => {
        const content = "ñ€😀".repeat(500_000);

        expect((await cipher.decrypt(await cipher.encrypt(content))) === content).toBe(true);
    });

    it("does not say that nothing changed when the previous data cannot be recovered", async () => {
        await createAppData();
        const backup = await ExecuteReadBackupUseCase(createFile(await exportFile()));
        Object.assign(failure, { key: "transactions", isPermanent: true });

        await expect(ExecuteRestoreBackupUseCase(backup)).rejects.toThrow("algunos datos pueden haber cambiado");
    });
});
