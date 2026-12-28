import { DEFAULT_CURRENCY_CODE } from "src/core/adapters/format/domain/constants/currency.constant";
import { CurrencyFormatContext } from "src/core/adapters/format/domain/context/currency-format.context";
import type { CurrencyFormatGenerator } from "src/core/adapters/format/domain/interface/currency/currency-format-generator.interface";
import type { CurrencyFormatStrategy } from "src/core/adapters/format/domain/interface/currency/currency-format-strategy.interface";

import { IntlCurrencyFormatStrategy } from "src/core/adapters/format/infrastructure/strategies/intl-currency-format.strategy";

export class CurrencyFormatGeneratorSingleton implements CurrencyFormatGenerator {
    private static instance: CurrencyFormatGeneratorSingleton;
    private readonly formatContext: CurrencyFormatContext;

    private constructor(strategy: CurrencyFormatStrategy) {
        this.formatContext = new CurrencyFormatContext(strategy);
    }

    public static getInstance(): CurrencyFormatGeneratorSingleton {
        if (!CurrencyFormatGeneratorSingleton.instance) {
            const defaultStrategy = new IntlCurrencyFormatStrategy(DEFAULT_CURRENCY_CODE);
            CurrencyFormatGeneratorSingleton.instance = new CurrencyFormatGeneratorSingleton(defaultStrategy);
        }
        return CurrencyFormatGeneratorSingleton.instance;
    }

    public formatCurrency(amount: number): string {
        return this.formatContext.formatCurrency(amount);
    }

    public getSymbol(): string {
        return this.formatContext.getSymbol();
    }

    public changeStrategy(strategy: CurrencyFormatStrategy): void {
        this.formatContext.setStrategy(strategy);
    }
}
