import { useSearchParams } from "react-router-dom";

const ACTION_PARAM = "action";
const NOTIFICATIONS_ACTION = "notifications";

export interface UseNotificationsPanelReturn {
    isPanelOpen: boolean;
    handlePanelOpen: () => void;
    handlePanelClose: () => void;
}

/** The window opens over the current page, whatever it is. */
export const useNotificationsPanel = (): UseNotificationsPanelReturn => {
    const [searchParams, setSearchParams] = useSearchParams();

    return {
        isPanelOpen: searchParams.get(ACTION_PARAM) === NOTIFICATIONS_ACTION,
        handlePanelOpen: () => setSearchParams({ [ACTION_PARAM]: NOTIFICATIONS_ACTION }),
        handlePanelClose: () => setSearchParams({}, { replace: true }),
    };
};
