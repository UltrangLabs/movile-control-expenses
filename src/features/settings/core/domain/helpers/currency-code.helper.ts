import {
    CURRENCIES,
    CURRENCY_CODES,
    type CurrencyCode,
    DEFAULT_CURRENCY_CODE,
} from "src/core/adapters/format/domain/constants/currency.constant";

export const checkIsCurrencyCode = (value: unknown): value is CurrencyCode => {
    return CURRENCY_CODES.some((code) => code === value);
};

/** Only a suggestion: the user may be travelling or use another currency. */
export const suggestCurrency = (timeZone: string): CurrencyCode => {
    const currency = CURRENCIES.find(({ timeZones }) => {
        // The zones of some countries share a prefix that ends in "/"
        return timeZones.some((zone) => (zone.endsWith("/") ? timeZone.startsWith(zone) : timeZone === zone));
    });

    return currency?.code ?? DEFAULT_CURRENCY_CODE;
};
