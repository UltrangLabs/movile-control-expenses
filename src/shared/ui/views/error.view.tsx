import { type ReactElement, useEffect } from "react";
import { useRouteError } from "react-router-dom";

import { APP_PATHS } from "src/core/common/presentation/routes/routes";

import { logError } from "src/shared/helpers/log-error.helper";

/** Takes the place of the app when a screen fails. Without it, the router would show the technical error. */
export const ErrorView = (): ReactElement => {
    const error = useRouteError();

    useEffect(() => logError(error), [error]);

    // Loads the whole app again, because its state may be the cause
    const handleReloadClick = (): void => window.location.assign(APP_PATHS.HOME);

    return (
        <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background p-6 text-center">
            <h1 className="text-xl font-bold text-white">Algo salió mal</h1>
            <p role="alert" className="max-w-sm text-sm text-foreground-secondary">
                No pudimos mostrar esta pantalla. Tus datos guardados no se borraron.
            </p>
            <button
                type="button"
                onClick={handleReloadClick}
                className="min-h-12 w-full max-w-sm rounded-xl bg-primary text-sm font-bold text-white"
            >
                Volver a Inicio
            </button>
        </main>
    );
};
