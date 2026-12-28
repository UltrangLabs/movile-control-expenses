import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { checkIsCurrencyCode } from "src/features/settings/core/domain/helpers/currency-code.helper";
import type { CurrencyRepository } from "src/features/settings/core/domain/repositories/currency.repository";
import type { CurrencyFormatChanger } from "src/features/settings/core/domain/types/currency-format-changer.type";

export class SaveCurrencyUseCase {
    public constructor(
        private readonly currencyRepository: CurrencyRepository,
        private readonly changeCurrencyFormat: CurrencyFormatChanger,
    ) {}

    /** Only changes how the amounts are shown. They are not converted. */
    public async execute(code: unknown): Promise<void> {
        if (!checkIsCurrencyCode(code)) {
            throw CustomError.badRequest({
                payload: [{ message: "Elige una moneda de la lista", path: "currency" }],
                path: "currency",
            });
        }

        await this.currencyRepository.saveCurrency(code);
        this.changeCurrencyFormat(code);
    }
}
