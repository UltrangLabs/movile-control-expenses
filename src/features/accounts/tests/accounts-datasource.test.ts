import { beforeEach, describe, expect, it, vi } from "vitest";

import { DefaultAccountsGeneratorImpl } from "src/features/accounts/core/domain/generators/default-accounts.generator";

import { AccountDataSourcePreferences } from "src/features/accounts/core/infrastructure/datasources/preferences/accounts.datasource";
import { AccountMapper } from "src/features/accounts/core/infrastructure/mappers/account.mapper";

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
    return new AccountDataSourcePreferences(new DefaultAccountsGeneratorImpl(uuidHelper), new AccountMapper(), uuidHelper);
};

const saveLegacyAccounts = (...accounts: object[]): void => {
    storage.set("accounts", JSON.stringify(accounts));
};

describe("AccountDataSourcePreferences", () => {
    beforeEach(() => storage.clear());

    it("keeps the balance of accounts saved without type or initial balance", async () => {
        saveLegacyAccounts(
            { id: "1", name: "Efectivo", balance: 850, icon: "💵" },
            { id: "2", name: "Visa", balance: -720.5, icon: "💳" },
            { id: "3", name: "Ahorros", balance: 0, icon: "🐷" },
            { id: "4", name: "Otra", balance: 10, icon: "🎲" },
        );

        const accounts = await createDatasource().getAccounts();

        expect(accounts.map(({ type, initialBalance }) => [type, initialBalance])).toEqual([
            ["cash", 850],
            ["card", -720.5],
            ["bank", 0],
            ["cash", 10],
        ]);
    });

    it("keeps the other legacy accounts when one is edited", async () => {
        saveLegacyAccounts(
            { id: "1", name: "Efectivo", balance: 850, icon: "💵" },
            { id: "2", name: "Visa", balance: -720, icon: "💳" },
        );
        const datasource = createDatasource();

        await datasource.updateAccount("1", { name: "Billetera", type: "cash", icon: "💰", initialBalance: 5 });

        const accounts = await datasource.getAccounts();
        expect(accounts).toEqual([
            { id: "1", name: "Billetera", type: "cash", icon: "💰", initialBalance: 5 },
            { id: "2", name: "Visa", type: "card", icon: "💳", initialBalance: -720 },
        ]);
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
