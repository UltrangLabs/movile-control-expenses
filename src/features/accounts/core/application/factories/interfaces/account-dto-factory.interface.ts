import type { SaveAccountDto } from "src/features/accounts/core/application/dtos/accounts/save-account.dto";

export interface AccountDtoFactory {
    createSaveAccountDto(rawData: unknown): SaveAccountDto;
}
