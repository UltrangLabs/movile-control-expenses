import { BiometricAuth, BiometryError, BiometryErrorType } from "@aparajita/capacitor-biometric-auth";

import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import type { IdentityVerifierDatasource } from "src/features/security/core/domain/datasources/identity-verifier.datasource";

const CANCEL_CODES: string[] = [
    BiometryErrorType.userCancel,
    BiometryErrorType.systemCancel,
    BiometryErrorType.appCancel,
    BiometryErrorType.authenticationFailed,
];

export class IdentityVerifierDataSourceDevice implements IdentityVerifierDatasource {
    public async checkIsAvailable(): Promise<boolean> {
        const { deviceIsSecure: isSecure } = await BiometricAuth.checkBiometry();

        return isSecure;
    }

    public async verify(): Promise<boolean> {
        try {
            await BiometricAuth.authenticate({
                androidTitle: "Verifica tu identidad",
                androidSubtitle: "Usa el bloqueo de tu teléfono",
                // The PIN, pattern or password of the device also works
                allowDeviceCredential: true,
                androidConfirmationRequired: false,
            });

            return true;
        } catch (error) {
            const code = error instanceof BiometryError ? error.code : "";

            if (CANCEL_CODES.includes(code)) {
                return false;
            }

            throw this.createError(code);
        }
    }

    private createError(code: string): CustomError {
        const isLockedOut = code === BiometryErrorType.biometryLockout;
        const message = isLockedOut
            ? "Demasiados intentos. Bloquea y desbloquea tu teléfono, e inténtalo de nuevo."
            : "No se pudo verificar tu identidad. Inténtalo de nuevo.";

        return CustomError.unauthorized({ message, path: "verify" });
    }
}
