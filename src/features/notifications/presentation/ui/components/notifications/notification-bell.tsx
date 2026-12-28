import type { ReactElement } from "react";
import { Bell } from "lucide-react";

import { ICON_SIZES } from "src/shared/constants/theme.constant";

import { useNotifications } from "src/features/notifications/presentation/hooks/logic/notifications/use-notifications.hook";
import { useNotificationsPanel } from "src/features/notifications/presentation/hooks/logic/notifications/use-notifications-panel.hook";

const MAX_COUNT = 9;

export const NotificationBell = (): ReactElement => {
    const { unreadIds } = useNotifications();
    const { handlePanelOpen } = useNotificationsPanel();
    const count = unreadIds.length;

    return (
        <button
            type="button"
            onClick={handlePanelOpen}
            aria-label={count > 0 ? `Notificaciones, ${count} sin leer` : "Notificaciones"}
            className="relative flex h-11 w-11 items-center justify-center rounded-full text-foreground-secondary"
        >
            <Bell size={ICON_SIZES.extraLarge} aria-hidden="true" />
            {count > 0 && (
                <span
                    aria-hidden="true"
                    className="absolute right-0.5 top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-xs font-bold text-background"
                >
                    {count > MAX_COUNT ? `${MAX_COUNT}+` : count}
                </span>
            )}
        </button>
    );
};
