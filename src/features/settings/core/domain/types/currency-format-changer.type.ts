import type { CurrencyCode } from "src/core/adapters/format/domain/constants/currency.constant";

/** Makes every amount of the app use the currency. */
export type CurrencyFormatChanger = (code: CurrencyCode) => void;
