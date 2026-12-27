import { useLocation } from "react-router-dom";

import { APP_PATHS } from "src/core/common/presentation/routes/routes";

import { useFormPanel, type UseFormPanelReturn } from "src/shared/hooks/use-form-panel.hook";

const PATHS_WITH_PANEL: string[] = [APP_PATHS.HOME, APP_PATHS.TRANSACTIONS];

export const useTransactionPanel = (): UseFormPanelReturn => {
    const { pathname } = useLocation();

    return useFormPanel(PATHS_WITH_PANEL.includes(pathname) ? pathname : APP_PATHS.TRANSACTIONS);
};
