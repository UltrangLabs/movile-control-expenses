import { beforeEach, describe, expect, it, vi } from "vitest";

import { currencyFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import { suggestCurrency } from "src/features/settings/core/domain/helpers/currency-code.helper";

const storage = vi.hoisted(() => new Map<string, string>());

vi.mock("@capacitor/preferences", () => ({
    Preferences: {
        get: async ({ key }: { key: string }): Promise<{ value: string | null }> => ({ value: storage.get(key) ?? null }),
        set: async ({ key, value }: { key: string; value: string }): Promise<void> => {
            storage.set(key, value);
        },
    },
}));

const { ExecuteGetCurrencyUseCase, ExecuteSaveCurrencyUseCase } =
    await import("src/features/settings/core/di/settings.dependency");

describe("currency", () => {
    beforeEach(() => storage.clear());

    it("is unknown until the user chooses it, and then every amount uses it", async () => {
        expect(await ExecuteGetCurrencyUseCase()).toBeNull();

        await ExecuteSaveCurrencyUseCase("EUR");

        expect(await ExecuteGetCurrencyUseCase()).toBe("EUR");
        expect(currencyFormatHelper(5)).toContain("€");
    });

    it("applies the saved one when the app opens", async () => {
        storage.set("currency", "BRL");
        await ExecuteGetCurrencyUseCase();

        expect(currencyFormatHelper(5)).toContain("R$");
    });

    it("rejects unknown currencies and asks again if the saved one is damaged", async () => {
        await expect(ExecuteSaveCurrencyUseCase("XXX")).rejects.toThrow("Elige una moneda de la lista");
        storage.set("currency", "XXX");

        expect(await ExecuteGetCurrencyUseCase()).toBeNull();
    });

    it.each([
        ["America/Guayaquil", "USD"],
        ["America/Bogota", "COP"],
        ["America/Argentina/Salta", "ARS"],
        ["America/Buenos_Aires", "ARS"],
        ["Asia/Tokyo", "USD"],
        ["", "USD"],
    ])("suggests for %s the currency %s", (timeZone, code) => {
        expect(suggestCurrency(timeZone)).toBe(code);
    });
});
