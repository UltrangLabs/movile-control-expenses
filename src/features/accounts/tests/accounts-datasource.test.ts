import { beforeEach, describe, expect, it, vi } from "vitest";

import { DefaultAccountsGeneratorImpl } from "src/features/accounts/core/domain/generators/default-accounts.generator";

import { AccountDataSourcePreferences } from "src/features/accounts/core/infrastructure/datasources/preferences/accounts.datasource";
import { AccountMapperImpl } from "src/features/accounts/core/infrastructure/mappers/account.mapper";

const storage = vi.hoisted(() => new Map<string, string>());

vi.mock("@capacitor/preferences", () => ({
    Preferences: {
        get: async ({ key }: { key: string }): Promise<{ value: string | null }> => ({ value: storage.get(key) ?? null }),
        set: async ({ key, value }: { key: string; value: string }): Promise<void> => {
            storage.set(key, value);
        },
    },
}));

const { uuidHelper } = await import("src/core/adapters/uuid/di/uuid.dependencies");

const createDatasource = (): AccountDataSourcePreferences => {
    return new AccountDataSourcePreferences(new DefaultAccountsGeneratorImpl(uuidHelper), new AccountMapperImpl(), uuidHelper);
};

describe("AccountDataSourcePreferences", () => {
    beforeEach(() => storage.clear());

    it("starts with an empty cash account and keeps the same one afterwards", async () => {
        const accounts = await createDatasource().getAccounts();

        expect(accounts).toEqual([{ id: accounts[0].id, name: "Efectivo", type: "cash", icon: "💵", initialBalance: 0 }]);
        expect(await createDatasource().getAccounts()).toEqual(accounts);
    });

    it("only changes the edited account", async () => {
        const datasource = createDatasource();
        const [cash] = await datasource.getAccounts();
        const card = await datasource.createAccount({ name: "Visa", type: "card", icon: "💳", initialBalance: -720 });

        const edited = await datasource.updateAccount(cash.id, {
            name: "Billetera",
            type: "cash",
            icon: "💰",
            initialBalance: 5,
        });

        expect(edited).toEqual({ id: cash.id, name: "Billetera", type: "cash", icon: "💰", initialBalance: 5 });
        expect(await datasource.getAccounts()).toEqual([edited, card]);
    });

    it("rejects stored accounts without a valid type", async () => {
        storage.set("accounts", JSON.stringify([{ id: "1", name: "Efectivo", icon: "💵", initialBalance: 5 }]));

        await expect(createDatasource().getAccounts()).rejects.toThrow("Algunos de tus datos están dañados");
    });

    it("does not restore the default accounts after deleting them all", async () => {
        const datasource = createDatasource();

        for (const { id } of await datasource.getAccounts()) {
            await datasource.deleteAccount(id);
        }

        expect(await datasource.getAccounts()).toEqual([]);
    });

    it("rejects changes to an account that does not exist", async () => {
        await expect(createDatasource().deleteAccount("missing")).rejects.toThrow("La cuenta ya no existe");
    });
});
