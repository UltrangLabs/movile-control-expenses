import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

import { APP_PATHS } from "src/core/common/presentation/routes/routes";

const PANEL_ACTION = {
    NEW: "new",
    EDIT: "edit",
} as const;

const PATHS_WITH_PANEL: string[] = [APP_PATHS.HOME, APP_PATHS.TRANSACTIONS];

export interface UseTransactionPanelReturn {
    isCreating: boolean;
    editingId: string | null;
    handlePanelOpen: () => void;
    handleEditOpen: (transactionId: string) => void;
    handlePanelClose: () => void;
}

export const useTransactionPanel = (): UseTransactionPanelReturn => {
    const { pathname } = useLocation();
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const action = searchParams.get("action");

    const openPanel = (params: Record<string, string>): void => {
        const hasPanel = PATHS_WITH_PANEL.includes(pathname);

        navigate({
            pathname: hasPanel ? pathname : APP_PATHS.TRANSACTIONS,
            search: `?${new URLSearchParams(params)}`,
        });
    };

    const handlePanelOpen = (): void => openPanel({ action: PANEL_ACTION.NEW });
    const handleEditOpen = (transactionId: string): void => openPanel({ action: PANEL_ACTION.EDIT, id: transactionId });
    const handlePanelClose = (): void => setSearchParams({}, { replace: true });

    return {
        isCreating: action === PANEL_ACTION.NEW,
        editingId: action === PANEL_ACTION.EDIT ? searchParams.get("id") : null,
        handlePanelOpen,
        handleEditOpen,
        handlePanelClose,
    };
};
