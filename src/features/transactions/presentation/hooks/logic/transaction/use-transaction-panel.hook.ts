import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import { APP_PATHS } from "src/core/common/presentation/routes/routes";

const ACTION_PARAM = "action";
const NEW_ACTION = "new";
const PATHS_WITH_PANEL: string[] = [APP_PATHS.HOME, APP_PATHS.TRANSACTIONS];

export interface UseTransactionPanelReturn {
    isPanelOpen: boolean;
    handlePanelOpen: () => void;
    handlePanelClose: () => void;
}

export const useTransactionPanel = (): UseTransactionPanelReturn => {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();

    const handlePanelOpen = (): void => {
        const hasPanel = PATHS_WITH_PANEL.includes(pathname);

        navigate({
            pathname: hasPanel ? pathname : APP_PATHS.TRANSACTIONS,
            search: `?${ACTION_PARAM}=${NEW_ACTION}`,
        });
    };

    const handlePanelClose = (): void => {
        setSearchParams({}, { replace: true });
    };

    return {
        isPanelOpen: searchParams.get(ACTION_PARAM) === NEW_ACTION,
        handlePanelOpen,
        handlePanelClose,
    };
};
