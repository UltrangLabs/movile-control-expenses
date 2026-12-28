import { CURRENCIES, type Currency, type CurrencyCode } from "src/core/adapters/format/domain/constants/currency.constant";
import type { CurrencyFormatStrategy } from "src/core/adapters/format/domain/interface/currency/currency-format-strategy.interface";

const CENTS_DIGITS = 2;

export class IntlCurrencyFormatStrategy implements CurrencyFormatStrategy {
    private readonly currency: Currency;

    public constructor(code: CurrencyCode) {
        this.currency = CURRENCIES.find((currency) => currency.code === code) ?? CURRENCIES[0];
    }

    public formatCurrency(amount: number): string {
        return this.createFormatter(amount).format(amount);
    }

    public getSymbol(): string {
        const symbol = this.createFormatter(0)
            .formatToParts(0)
            .find(({ type }) => type === "currency");

        return symbol?.value ?? this.currency.code;
    }

    private createFormatter(amount: number): Intl.NumberFormat {
        const { code, locale } = this.currency;
        const currencyStyle = { style: "currency", currency: code, currencyDisplay: "narrowSymbol" } as const;
        const digits = new Intl.NumberFormat(locale, currencyStyle).resolvedOptions().maximumFractionDigits ?? CENTS_DIGITS;

        // Some currencies have no cents, but an amount that has them is never shown rounded
        const fractionDigits = Number.isInteger(amount) ? digits : CENTS_DIGITS;

        return new Intl.NumberFormat(locale, {
            ...currencyStyle,
            minimumFractionDigits: fractionDigits,
            maximumFractionDigits: fractionDigits,
        });
    }
}
