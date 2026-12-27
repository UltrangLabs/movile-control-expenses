import { APP_PATHS } from "src/core/common/presentation/routes/routes";

import { useFormPanel, type UseFormPanelReturn } from "src/shared/hooks/use-form-panel.hook";

export const useAccountPanel = (): UseFormPanelReturn => useFormPanel(APP_PATHS.ACCOUNTS);
