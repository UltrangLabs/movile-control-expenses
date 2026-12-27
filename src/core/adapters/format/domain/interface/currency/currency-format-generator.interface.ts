import type { CurrencyFormatStrategy } from "src/core/adapters/format/domain/interface/currency/currency-format-strategy.interface";

export interface CurrencyFormatGenerator extends CurrencyFormatStrategy {
    changeStrategy(strategy: CurrencyFormatStrategy): void;
}
