import type { CurrencyCode } from "src/core/adapters/format/domain/constants/currency.constant";

import { CurrencyFormatGeneratorSingleton } from "src/core/adapters/format/infrastructure/generator/currency-format.generator";
import { DateFormatGeneratorSingleton } from "src/core/adapters/format/infrastructure/generator/date-format.generator";
import { TimeFormatGeneratorSingleton } from "src/core/adapters/format/infrastructure/generator/time-format.generator";
import { IntlCurrencyFormatStrategy } from "src/core/adapters/format/infrastructure/strategies/intl-currency-format.strategy";

const adapterCurrencyFormatter = CurrencyFormatGeneratorSingleton.getInstance();
const adapterDateFormatter = DateFormatGeneratorSingleton.getInstance();
const adapterTimeFormatter = TimeFormatGeneratorSingleton.getInstance();

export const currencyFormatHelper = (amount: number): string => {
    return adapterCurrencyFormatter.formatCurrency(amount);
};

export const currencySymbolHelper = (): string => adapterCurrencyFormatter.getSymbol();

/** The amounts already on the screen need to be rendered again. */
export const changeCurrencyFormat = (code: CurrencyCode): void => {
    adapterCurrencyFormatter.changeStrategy(new IntlCurrencyFormatStrategy(code));
};

export const dateFormatHelper = (date: Date | string): string => {
    return adapterDateFormatter.formatDate(date);
};

export const monthFormatHelper = (date: Date): string => {
    return adapterDateFormatter.formatMonth(date);
};

export const timeFormatHelper = (date: Date | string): string => {
    return adapterTimeFormatter.formatTime(date);
};
