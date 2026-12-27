import type { ReactElement } from "react";

import { SubPageHeader } from "src/shared/ui/components/sub-page-header";

import { IdentityLockCard } from "src/features/security/presentation/ui/components/identity/identity-lock-card";

export const SecurityView = (): ReactElement => {
    return (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-4 pb-10 animate-slide-up md:p-8">
            <SubPageHeader title="Seguridad" />
            <IdentityLockCard />
        </div>
    );
};
