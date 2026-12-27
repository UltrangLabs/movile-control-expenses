import { useNavigate, useSearchParams } from "react-router-dom";

import { APP_PATHS } from "src/core/common/presentation/routes/routes";

const PANEL_ACTION = {
    NEW: "new",
    EDIT: "edit",
} as const;

export interface UseAccountPanelReturn {
    isCreating: boolean;
    editingId: string | null;
    handleCreateOpen: () => void;
    handleEditOpen: (accountId: string) => void;
    handlePanelClose: () => void;
}

export const useAccountPanel = (): UseAccountPanelReturn => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const action = searchParams.get("action");

    const openPanel = (params: Record<string, string>): void => {
        navigate({ pathname: APP_PATHS.ACCOUNTS, search: `?${new URLSearchParams(params)}` });
    };

    const handleCreateOpen = (): void => openPanel({ action: PANEL_ACTION.NEW });
    const handleEditOpen = (accountId: string): void => openPanel({ action: PANEL_ACTION.EDIT, id: accountId });
    const handlePanelClose = (): void => setSearchParams({}, { replace: true });

    return {
        isCreating: action === PANEL_ACTION.NEW,
        editingId: action === PANEL_ACTION.EDIT ? searchParams.get("id") : null,
        handleCreateOpen,
        handleEditOpen,
        handlePanelClose,
    };
};
