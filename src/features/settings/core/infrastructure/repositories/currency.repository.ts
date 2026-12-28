import type { CurrencyCode } from "src/core/adapters/format/domain/constants/currency.constant";

import type { CurrencyDatasource } from "src/features/settings/core/domain/datasources/currency.datasource";
import type { CurrencyRepository } from "src/features/settings/core/domain/repositories/currency.repository";

export class CurrencyRepositoryImpl implements CurrencyRepository {
    public constructor(private readonly currencyDatasource: CurrencyDatasource) {}

    public getCurrency(): Promise<CurrencyCode | null> {
        return this.currencyDatasource.getCurrency();
    }

    public saveCurrency(code: CurrencyCode): Promise<void> {
        return this.currencyDatasource.saveCurrency(code);
    }
}
