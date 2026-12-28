import { describe, expect, it } from "vitest";

import { CURRENCY_CODES, type CurrencyCode } from "src/core/adapters/format/domain/constants/currency.constant";

import { IntlCurrencyFormatStrategy } from "src/core/adapters/format/infrastructure/strategies/intl-currency-format.strategy";

const format = (code: CurrencyCode, amount: number): string => {
    return new IntlCurrencyFormatStrategy(code).formatCurrency(amount).replaceAll(/\s/g, " ");
};

describe("currency format", () => {
    it("uses the symbol and the separators of each currency", () => {
        expect(format("USD", 12345.6)).toBe("$12,345.60");
        expect(format("EUR", 12345.6)).toBe("12.345,60 €");
        expect(format("PEN", 1234.5)).toBe("S/ 1,234.50");
        expect(format("MXN", -20)).toBe("-$20.00");
    });

    it("never hides the cents, even if the currency does not use them", () => {
        expect(format("CLP", 5000)).toBe("$5.000");
        expect(format("CLP", 5000.25)).toBe("$5.000,25");
    });

    it.each(CURRENCY_CODES)("%s has a symbol and shows every digit", (code) => {
        const symbol = new IntlCurrencyFormatStrategy(code).getSymbol();

        expect(symbol).toBeTruthy();
        expect(format(code, 1234.56)).toContain(symbol);
        expect(format(code, 1234.56).replaceAll(/\D/g, "")).toBe("123456");
    });
});
