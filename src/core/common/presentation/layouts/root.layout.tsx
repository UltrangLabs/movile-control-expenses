import type { ReactElement } from "react";

import { useDeviceBackButton } from "src/core/common/presentation/hooks/use-device-back-button.hook";
import { AppLayout } from "src/core/common/presentation/layouts/app.layout";

import { IdentityGate } from "src/features/security/presentation/ui/components/identity/identity-gate";

/** The data of the app only loads after the user is verified. */
export const RootLayout = (): ReactElement => {
    useDeviceBackButton();

    return (
        <IdentityGate>
            <AppLayout />
        </IdentityGate>
    );
};
