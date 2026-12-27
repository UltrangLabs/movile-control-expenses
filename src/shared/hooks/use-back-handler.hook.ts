import { useEffect, useEffectEvent } from "react";

import { backHandlerStore } from "src/shared/stores/back-handler.store";

/** Makes the back button of the device close a window while it is open. */
export const useBackHandler = (onBack: () => void, isOpen = true): void => {
    // Keeps the place of the window in the queue even if its handler changes
    const handleBack = useEffectEvent(onBack);

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        return backHandlerStore.add(() => handleBack());
    }, [isOpen]);
};
