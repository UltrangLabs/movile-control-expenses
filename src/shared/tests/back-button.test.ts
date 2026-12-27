import { describe, expect, it, vi } from "vitest";

import { APP_PATHS, getParentPath } from "src/core/common/presentation/routes/routes";

import { backHandlerStore } from "src/shared/stores/back-handler.store";

describe("back button", () => {
    it("closes only the last window opened", () => {
        const closePanel = vi.fn();
        const closeDialog = vi.fn();
        const removePanel = backHandlerStore.add(closePanel);
        const removeDialog = backHandlerStore.add(closeDialog);

        expect(backHandlerStore.closeLast()).toBe(true);
        expect(closeDialog).toHaveBeenCalledOnce();
        expect(closePanel).not.toHaveBeenCalled();

        removeDialog();
        backHandlerStore.closeLast();
        expect(closePanel).toHaveBeenCalledOnce();

        removePanel();
        expect(backHandlerStore.closeLast()).toBe(false);
    });

    it.each([
        [APP_PATHS.HOME, null],
        [APP_PATHS.ACCOUNTS, APP_PATHS.HOME],
        [APP_PATHS.MORE, APP_PATHS.HOME],
        [APP_PATHS.REPORTS, APP_PATHS.MORE],
    ])("goes from %s to %s", (path, parentPath) => {
        expect(getParentPath(path)).toBe(parentPath);
    });
});
