import type { IdentityLockDatasource } from "src/features/security/core/domain/datasources/identity-lock.datasource";
import type { IdentityVerifierDatasource } from "src/features/security/core/domain/datasources/identity-verifier.datasource";
import type { IdentityRepository } from "src/features/security/core/domain/repositories/identity.repository";

export class IdentityRepositoryImpl implements IdentityRepository {
    public constructor(
        private readonly identityLockDatasource: IdentityLockDatasource,
        private readonly identityVerifierDatasource: IdentityVerifierDatasource,
    ) {}

    public getIsLockEnabled(): Promise<boolean> {
        return this.identityLockDatasource.getIsEnabled();
    }

    public saveIsLockEnabled(isEnabled: boolean): Promise<void> {
        return this.identityLockDatasource.saveIsEnabled(isEnabled);
    }

    public checkIsVerificationAvailable(): Promise<boolean> {
        return this.identityVerifierDatasource.checkIsAvailable();
    }

    public verify(): Promise<boolean> {
        return this.identityVerifierDatasource.verify();
    }
}
