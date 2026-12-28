import type { CurrencyCode } from "src/core/adapters/format/domain/constants/currency.constant";

export abstract class CurrencyDatasource {
    /** Returns null when the user has not chosen one. */
    public abstract getCurrency(): Promise<CurrencyCode | null>;
    public abstract saveCurrency(code: CurrencyCode): Promise<void>;
}
