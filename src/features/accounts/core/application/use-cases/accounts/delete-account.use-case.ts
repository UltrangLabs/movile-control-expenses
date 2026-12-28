import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import type { AccountsRepository } from "src/features/accounts/core/domain/repositories/accounts.repository";
import type { AccountUsageChecker } from "src/features/accounts/core/domain/types/account-usage-checker.type";

export class DeleteAccountUseCase {
    public constructor(
        private readonly repository: AccountsRepository,
        private readonly checkIsAccountInUse: AccountUsageChecker,
    ) {}

    public async execute(id: string): Promise<void> {
        const isInUse = await this.checkIsAccountInUse(id);

        if (isInUse) {
            throw CustomError.conflict({
                message: "Esta cuenta tiene transacciones. Elimínalas o cámbialas de cuenta primero.",
                path: "id",
            });
        }

        await this.repository.deleteAccount(id);
    }
}
