import type { ReactElement } from "react";
import { App } from "@capacitor/app";

import { getErrorMessage } from "src/shared/helpers/error-message.helper";
import { useBackHandler } from "src/shared/hooks/use-back-handler.hook";

import { useAcceptTerms } from "src/features/legal/presentation/hooks/use-cases/terms/accept-terms.hook";
import { LegalDialog } from "src/features/legal/presentation/ui/components/legal/legal-dialog";

/** Asks to accept the terms before using the app. It only closes when they are accepted. */
export const TermsGate = (): ReactElement => {
    const { executeMutation, isPending, errorDetails } = useAcceptTerms();

    // Without accepting, the back button leaves the app
    useBackHandler(() => void App.minimizeApp());

    const handleOutsideClick = (): void => undefined;
    const handleAcceptClick = (): void => executeMutation();

    return (
        <LegalDialog onClose={handleOutsideClick}>
            <p className="mt-4 text-sm text-foreground-secondary">
                Para usar PocketCap, lee y acepta los Términos y Condiciones y la Política de Privacidad.
            </p>
            {errorDetails && (
                <p role="alert" className="mt-3 text-sm font-medium text-white">
                    {getErrorMessage(errorDetails)}
                </p>
            )}
            <button
                type="button"
                onClick={handleAcceptClick}
                disabled={isPending}
                className="mt-4 min-h-12 w-full rounded-xl bg-primary text-sm font-bold text-white disabled:opacity-50"
            >
                He leído y acepto
            </button>
        </LegalDialog>
    );
};
