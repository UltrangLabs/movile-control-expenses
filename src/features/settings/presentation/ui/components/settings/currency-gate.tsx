import type { ReactElement } from "react";
import { App } from "@capacitor/app";

import { useBackHandler } from "src/shared/hooks/use-back-handler.hook";

import { suggestCurrency } from "src/features/settings/core/domain/helpers/currency-code.helper";

import { CurrencyDialog } from "src/features/settings/presentation/ui/components/settings/currency-dialog";

/** Asks for the currency the first time. It only closes when one is chosen. */
export const CurrencyGate = (): ReactElement => {
    // Without choosing, the back button leaves the app
    useBackHandler(() => void App.minimizeApp());

    const handleClose = (): void => undefined;

    return (
        <CurrencyDialog
            initialCode={suggestCurrency(Intl.DateTimeFormat().resolvedOptions().timeZone)}
            description="Marcamos la más probable según tu zona horaria. Puedes cambiarla después en Más → Configuración."
            isCancelable={false}
            onClose={handleClose}
        />
    );
};
