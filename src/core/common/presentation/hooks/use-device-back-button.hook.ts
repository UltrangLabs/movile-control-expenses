import { useEffect, useEffectEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { App } from "@capacitor/app";
import { Capacitor } from "@capacitor/core";

import { getParentPath } from "src/core/common/presentation/routes/routes";

import { backHandlerStore } from "src/shared/stores/back-handler.store";

/** Back closes the open window, then goes up one page and, from the home page, leaves the app. */
export const useDeviceBackButton = (): void => {
    const { pathname } = useLocation();
    const navigate = useNavigate();

    const handleBackButton = useEffectEvent((): void => {
        if (backHandlerStore.closeLast()) {
            return;
        }

        const parentPath = getParentPath(pathname);

        if (parentPath) {
            navigate(parentPath, { replace: true });
        } else {
            void App.minimizeApp();
        }
    });

    useEffect(() => {
        if (!Capacitor.isNativePlatform()) {
            return;
        }

        const listener = App.addListener("backButton", () => handleBackButton());

        return (): void => {
            void listener.then(({ remove }) => remove());
        };
    }, []);
};
