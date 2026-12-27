import type { ReactElement, ReactNode } from "react";

import { useIdentityLock } from "src/features/security/presentation/hooks/logic/identity/use-identity-lock.hook";
import { useCheckLockEnabled } from "src/features/security/presentation/hooks/use-cases/identity/check-lock-enabled.hook";
import { LockCover } from "src/features/security/presentation/ui/components/identity/lock-cover";
import { UnlockPanel } from "src/features/security/presentation/ui/components/identity/unlock-panel";

interface IdentityGateProps {
    readonly children: ReactNode;
}

/** Asks for the identity when the app opens, if the user turned the option on. */
export const IdentityGate = ({ children }: IdentityGateProps): ReactElement => {
    const { data: isEnabled, isLoading } = useCheckLockEnabled();

    if (isLoading) {
        return <div className="h-screen bg-background" />;
    }

    // If the option could not be read, it is safer to ask
    return <IdentityLock isEnabled={isEnabled ?? true}>{children}</IdentityLock>;
};

interface IdentityLockProps extends IdentityGateProps {
    readonly isEnabled: boolean;
}

const IdentityLock = ({ isEnabled, children }: IdentityLockProps): ReactElement => {
    const { isLocked, isCovered, hasBeenUnlocked, handleUnlock } = useIdentityLock(isEnabled);

    return (
        <>
            {/* It stays mounted when it locks again, so a half-filled form is not lost */}
            {hasBeenUnlocked && children}
            {(isLocked || isCovered) && <LockCover>{isLocked && <UnlockPanel onUnlock={handleUnlock} />}</LockCover>}
        </>
    );
};
