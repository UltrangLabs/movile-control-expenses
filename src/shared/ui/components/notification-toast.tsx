import type { ReactElement } from "react";
import { useEffect, useSyncExternalStore } from "react";
import { X } from "lucide-react";

import { ICON_SIZES } from "src/shared/constants/theme.constant";
import { notificationStore } from "src/shared/stores/notification.store";

const VISIBLE_TIME_IN_MS = 5000;

export const NotificationToast = (): ReactElement => {
    const message = useSyncExternalStore(notificationStore.subscribe, notificationStore.getSnapshot);

    const handleDismissClick = (): void => notificationStore.dismiss();

    useEffect(() => {
        if (!message) {
            return;
        }

        const timer = setTimeout(() => notificationStore.dismiss(), VISIBLE_TIME_IN_MS);

        return () => clearTimeout(timer);
    }, [message]);

    return (
        <div
            role="alert"
            className="fixed inset-x-4 z-[60] mx-auto max-w-md"
            style={{ top: "max(env(safe-area-inset-top), 16px)" }}
        >
            {message && (
                <div className="flex items-center gap-3 rounded-2xl bg-danger py-2 pl-4 pr-2 text-sm font-medium text-white shadow-xl animate-fade-in">
                    <span className="flex-1">{message}</span>
                    <button
                        type="button"
                        onClick={handleDismissClick}
                        aria-label="Cerrar aviso"
                        className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-full"
                    >
                        <X size={ICON_SIZES.medium} />
                    </button>
                </div>
            )}
        </div>
    );
};
