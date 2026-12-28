import type { CurrencyCode } from "src/core/adapters/format/domain/constants/currency.constant";

import type { CurrencyRepository } from "src/features/settings/core/domain/repositories/currency.repository";
import type { CurrencyFormatChanger } from "src/features/settings/core/domain/types/currency-format-changer.type";

export class GetCurrencyUseCase {
    public constructor(
        private readonly currencyRepository: CurrencyRepository,
        private readonly changeCurrencyFormat: CurrencyFormatChanger,
    ) {}

    /** Also applies it, because it can change when the app opens or when a backup is restored. */
    public async execute(): Promise<CurrencyCode | null> {
        const code = await this.currencyRepository.getCurrency();

        if (code) {
            this.changeCurrencyFormat(code);
        }

        return code;
    }
}
