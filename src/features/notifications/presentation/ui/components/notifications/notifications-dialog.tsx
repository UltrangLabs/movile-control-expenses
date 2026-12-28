import type { ReactElement } from "react";
import { X } from "lucide-react";

import { ICON_SIZES } from "src/shared/constants/theme.constant";
import { WindowsModal } from "src/shared/ui/components/windows-modal";

import { useNotifications } from "src/features/notifications/presentation/hooks/logic/notifications/use-notifications.hook";
import { useNotificationsPanel } from "src/features/notifications/presentation/hooks/logic/notifications/use-notifications-panel.hook";
import { useMarkNotificationsRead } from "src/features/notifications/presentation/hooks/use-cases/notifications/mark-notifications-read.hook";
import { NotificationItem } from "src/features/notifications/presentation/ui/components/notifications/notification-item";

export const NotificationsDialog = (): ReactElement | null => {
    const { isPanelOpen, handlePanelClose } = useNotificationsPanel();
    const { notifications, unreadIds } = useNotifications();
    const { executeMutation } = useMarkNotificationsRead();

    if (!isPanelOpen) {
        return null;
    }

    // On the way out, so the new ones can be told apart while the window is open
    const handleRead = (): void => {
        if (unreadIds.length > 0) {
            executeMutation(notifications.map(({ id }) => id));
        }
    };
    const handleClose = (): void => {
        handleRead();
        handlePanelClose();
    };

    return (
        <WindowsModal label="Notificaciones" onClose={handleClose}>
            <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">Notificaciones</h2>
                <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Cerrar"
                    className="-mr-2 flex h-11 w-11 items-center justify-center rounded-full text-white"
                >
                    <X size={ICON_SIZES.large} aria-hidden="true" />
                </button>
            </div>
            {notifications.length > 0 ? (
                <ul className="flex flex-col gap-3">
                    {notifications.map((notification) => (
                        <NotificationItem
                            key={notification.id}
                            notification={notification}
                            isUnread={unreadIds.includes(notification.id)}
                            onSelect={handleRead}
                        />
                    ))}
                </ul>
            ) : (
                <p className="py-6 text-center text-sm text-foreground-secondary">
                    No tienes avisos este mes. Aquí verás cuando te acerques al máximo de un presupuesto o te pases.
                </p>
            )}
        </WindowsModal>
    );
};
