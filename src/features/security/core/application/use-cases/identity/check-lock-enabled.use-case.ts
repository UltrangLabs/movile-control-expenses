import type { IdentityRepository } from "src/features/security/core/domain/repositories/identity.repository";

export class CheckLockEnabledUseCase {
    public constructor(private readonly identityRepository: IdentityRepository) {}

    public async execute(): Promise<boolean> {
        return await this.identityRepository.getIsLockEnabled();
    }
}
