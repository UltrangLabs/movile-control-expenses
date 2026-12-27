import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import type { IdentityRepository } from "src/features/security/core/domain/repositories/identity.repository";

export class ChangeLockUseCase {
    public constructor(private readonly identityRepository: IdentityRepository) {}

    /** Turning it off is also verified, so nobody else can do it with the app open. Returns whether it changed. */
    public async execute(isEnabled: boolean): Promise<boolean> {
        const isAvailable = await this.identityRepository.checkIsVerificationAvailable();

        if (isEnabled && !isAvailable) {
            throw CustomError.conflict({
                message: "Primero configura un PIN, un patrón o una huella en los ajustes de tu teléfono.",
                path: "isEnabled",
            });
        }

        if (isAvailable && !(await this.identityRepository.verify())) {
            return false;
        }

        await this.identityRepository.saveIsLockEnabled(isEnabled);

        return true;
    }
}
