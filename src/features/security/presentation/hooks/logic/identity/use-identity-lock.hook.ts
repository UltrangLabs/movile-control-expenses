import { useEffect, useEffectEvent, useRef, useState } from "react";
import { App } from "@capacitor/app";

/** Time that the user can spend in another app without being asked again. */
const MAX_AWAY_MILLISECONDS = 60_000;

export interface UseIdentityLockReturn {
    isLocked: boolean;
    /** Hides the content while the app is in the background. */
    isCovered: boolean;
    hasBeenUnlocked: boolean;
    handleUnlock: () => void;
}

export const useIdentityLock = (isEnabled: boolean): UseIdentityLockReturn => {
    // Only the value from when the app opens matters here: turning the option on does not lock at that moment
    const [isLocked, setIsLocked] = useState(isEnabled);
    const [hasBeenUnlocked, setHasBeenUnlocked] = useState(!isEnabled);
    const [isCovered, setIsCovered] = useState(false);
    const leftAt = useRef<number | null>(null);

    const handleActiveChange = useEffectEvent((isActive: boolean): void => {
        // While it is locked, the window of the device can also send the app to the background
        if (!isEnabled || isLocked) {
            return;
        }

        if (!isActive) {
            leftAt.current = Date.now();
            setIsCovered(true);
            return;
        }

        const awayTime = leftAt.current === null ? 0 : Date.now() - leftAt.current;
        leftAt.current = null;
        setIsCovered(false);
        // A negative time means that the clock of the device was changed
        setIsLocked(awayTime >= MAX_AWAY_MILLISECONDS || awayTime < 0);
    });

    useEffect(() => {
        const listener = App.addListener("appStateChange", ({ isActive }) => handleActiveChange(isActive));

        return (): void => {
            void listener.then(({ remove }) => remove());
        };
    }, []);

    const handleUnlock = (): void => {
        setIsLocked(false);
        setHasBeenUnlocked(true);
    };

    return { isLocked, isCovered, hasBeenUnlocked, handleUnlock };
};
