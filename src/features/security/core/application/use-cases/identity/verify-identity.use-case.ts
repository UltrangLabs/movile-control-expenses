import type { IdentityRepository } from "src/features/security/core/domain/repositories/identity.repository";

export class VerifyIdentityUseCase {
    public constructor(private readonly identityRepository: IdentityRepository) {}

    /**
     * Without a screen lock there is nothing to check, so the user gets in instead of losing access to the data.
     * Removing the screen lock already requires knowing it.
     */
    public async execute(): Promise<boolean> {
        const isAvailable = await this.identityRepository.checkIsVerificationAvailable();

        return isAvailable ? await this.identityRepository.verify() : true;
    }
}
