import { IdentityVerifierDataSourceDevice } from "src/features/security/core/infrastructure/datasources/device/identity-verifier.datasource";
import { IdentityLockDataSourcePreferences } from "src/features/security/core/infrastructure/datasources/preferences/identity-lock.datasource";
import { IdentityRepositoryImpl } from "src/features/security/core/infrastructure/repositories/identity.repository";

import { ChangeLockUseCase } from "src/features/security/core/application/use-cases/identity/change-lock.use-case";
import { CheckLockEnabledUseCase } from "src/features/security/core/application/use-cases/identity/check-lock-enabled.use-case";
import { CheckVerificationAvailableUseCase } from "src/features/security/core/application/use-cases/identity/check-verification-available.use-case";
import { VerifyIdentityUseCase } from "src/features/security/core/application/use-cases/identity/verify-identity.use-case";

//* Repositories
const identityRepository = new IdentityRepositoryImpl(
    new IdentityLockDataSourcePreferences(),
    new IdentityVerifierDataSourceDevice(),
);

//* Use Cases
const checkLockEnabledUseCase = new CheckLockEnabledUseCase(identityRepository);
const checkVerificationAvailableUseCase = new CheckVerificationAvailableUseCase(identityRepository);
const verifyIdentityUseCase = new VerifyIdentityUseCase(identityRepository);
const changeLockUseCase = new ChangeLockUseCase(identityRepository);

//* Use Cases Actions
export const ExecuteCheckLockEnabledUseCase = checkLockEnabledUseCase.execute.bind(checkLockEnabledUseCase);
export const ExecuteCheckVerificationAvailableUseCase = checkVerificationAvailableUseCase.execute.bind(
    checkVerificationAvailableUseCase,
);
export const ExecuteVerifyIdentityUseCase = verifyIdentityUseCase.execute.bind(verifyIdentityUseCase);
export const ExecuteChangeLockUseCase = changeLockUseCase.execute.bind(changeLockUseCase);
