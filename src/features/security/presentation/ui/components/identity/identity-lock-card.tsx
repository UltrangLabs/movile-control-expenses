import type { ReactElement } from "react";
import { ShieldCheck } from "lucide-react";

import { ICON_SIZES } from "src/shared/constants/theme.constant";
import { getErrorMessage } from "src/shared/helpers/error-message.helper";

import { useChangeLock } from "src/features/security/presentation/hooks/use-cases/identity/change-lock.hook";
import { useCheckLockEnabled } from "src/features/security/presentation/hooks/use-cases/identity/check-lock-enabled.hook";
import { useCheckVerificationAvailable } from "src/features/security/presentation/hooks/use-cases/identity/check-verification-available.hook";

export const IdentityLockCard = (): ReactElement => {
    const { data: isEnabled = false } = useCheckLockEnabled();
    const { data: isAvailable = false, isLoading } = useCheckVerificationAvailable();
    const { executeMutation, isPending, errorDetails } = useChangeLock();

    // It can always be turned off, even if the device no longer has a screen lock
    const isDisabled = isPending || (!isAvailable && !isEnabled);
    const handleSwitchClick = (): void => executeMutation(!isEnabled);

    return (
        <section className="flex flex-col gap-4 rounded-2xl border border-border bg-surface p-5">
            <button
                type="button"
                role="switch"
                aria-checked={isEnabled}
                aria-describedby="identity-lock-description"
                onClick={handleSwitchClick}
                disabled={isDisabled}
                className="flex min-h-12 w-full items-center justify-between gap-4 text-left font-bold text-white disabled:opacity-60"
            >
                Verificar identidad al abrir
                <span
                    aria-hidden="true"
                    className={`flex h-8 w-14 flex-shrink-0 items-center rounded-full border border-border-strong p-1 transition-colors ${
                        isEnabled ? "justify-end bg-primary" : "justify-start bg-surface-overlay"
                    }`}
                >
                    <span className="h-6 w-6 rounded-full bg-white" />
                </span>
            </button>
            <p id="identity-lock-description" className="text-sm text-foreground-secondary">
                Tu teléfono te pedirá la huella, el rostro o el PIN que ya usas para desbloquearlo. También al volver después de
                un minuto en otra app.
            </p>
            <p className="flex gap-2 rounded-xl bg-surface-overlay p-3 text-sm text-foreground-secondary">
                <ShieldCheck size={ICON_SIZES.large} aria-hidden="true" className="flex-shrink-0 text-primary-light" />
                La verificación la hace tu teléfono. PocketCap no recibe ni guarda tu huella, tu rostro ni tu PIN.
            </p>
            {!isLoading && !isAvailable && (
                <p role="status" className="text-sm font-medium text-white">
                    Para activarla, primero configura un PIN, un patrón o una huella en los ajustes de tu teléfono.
                </p>
            )}
            {errorDetails && (
                <p role="alert" className="text-sm font-medium text-white">
                    {getErrorMessage(errorDetails)}
                </p>
            )}
        </section>
    );
};
