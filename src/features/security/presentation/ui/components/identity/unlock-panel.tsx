import { type ReactElement, useEffect, useEffectEvent, useRef } from "react";
import { App } from "@capacitor/app";
import { LockKeyhole } from "lucide-react";

import { getErrorMessage } from "src/shared/helpers/error-message.helper";
import { useBackHandler } from "src/shared/hooks/use-back-handler.hook";

import { useVerifyIdentity } from "src/features/security/presentation/hooks/use-cases/identity/verify-identity.hook";

const LOCK_ICON_SIZE = 40;

interface UnlockPanelProps {
    readonly onUnlock: () => void;
}

export const UnlockPanel = ({ onUnlock: handleUnlock }: UnlockPanelProps): ReactElement => {
    const hasAsked = useRef(false);
    const { executeMutation, isPending, errorDetails } = useVerifyIdentity();

    // Without verifying, the back button leaves the app
    useBackHandler(() => void App.minimizeApp());

    const handleVerify = (): void => {
        executeMutation(undefined, {
            onSuccess: (isVerified) => {
                if (isVerified) {
                    handleUnlock();
                }
            },
        });
    };

    const askOnce = useEffectEvent((): void => {
        if (!hasAsked.current) {
            hasAsked.current = true;
            handleVerify();
        }
    });

    useEffect(() => askOnce(), []);

    return (
        <div className="mx-auto flex h-full max-w-sm flex-col items-center justify-center gap-4 text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-muted text-primary-light">
                <LockKeyhole size={LOCK_ICON_SIZE} aria-hidden="true" />
            </span>
            <h1 className="text-xl font-bold">PocketCap está bloqueada</h1>
            <p className="text-sm text-foreground-secondary">Verifica tu identidad con el bloqueo de tu teléfono.</p>
            {errorDetails && (
                <p role="alert" className="text-sm font-medium">
                    {getErrorMessage(errorDetails)}
                </p>
            )}
            <button
                type="button"
                onClick={handleVerify}
                disabled={isPending}
                className="mt-2 min-h-12 w-full rounded-xl bg-primary text-sm font-bold disabled:opacity-50"
            >
                Desbloquear
            </button>
        </div>
    );
};
