import { useNavigate, useSearchParams } from "react-router-dom";

const PANEL_ACTION = {
    NEW: "new",
    EDIT: "edit",
} as const;

export interface UseFormPanelReturn {
    isCreating: boolean;
    editingId: string | null;
    handleCreateOpen: () => void;
    handleEditOpen: (id: string) => void;
    handlePanelClose: () => void;
}

/** Keeps the state of a create/edit panel in the URL, so the back button closes it. */
export const useFormPanel = (panelPath: string): UseFormPanelReturn => {
    const navigate = useNavigate();
    const [searchParams, setSearchParams] = useSearchParams();
    const action = searchParams.get("action");

    const openPanel = (params: Record<string, string>): void => {
        navigate({ pathname: panelPath, search: `?${new URLSearchParams(params)}` });
    };

    return {
        isCreating: action === PANEL_ACTION.NEW,
        editingId: action === PANEL_ACTION.EDIT ? searchParams.get("id") : null,
        handleCreateOpen: () => openPanel({ action: PANEL_ACTION.NEW }),
        handleEditOpen: (id) => openPanel({ action: PANEL_ACTION.EDIT, id }),
        handlePanelClose: () => setSearchParams({}, { replace: true }),
    };
};
