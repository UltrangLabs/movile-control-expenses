import { useSearchParams } from "react-router-dom";

const BUDGET_ACTION = "budget";

export interface UseBudgetPanelReturn {
    isPanelOpen: boolean;
    handlePanelOpen: () => void;
    handlePanelClose: () => void;
}

export const useBudgetPanel = (): UseBudgetPanelReturn => {
    const [searchParams, setSearchParams] = useSearchParams();

    return {
        isPanelOpen: searchParams.get("action") === BUDGET_ACTION,
        handlePanelOpen: () => setSearchParams({ action: BUDGET_ACTION }),
        handlePanelClose: () => setSearchParams({}, { replace: true }),
    };
};
