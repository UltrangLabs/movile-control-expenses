import type { ReactElement } from "react";

import { SubPageHeader } from "src/shared/ui/components/sub-page-header";

import { CurrencyCard } from "src/features/settings/presentation/ui/components/settings/currency-card";
import { DeleteDataCard } from "src/features/settings/presentation/ui/components/settings/delete-data-card";

export const SettingsView = (): ReactElement => {
    return (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-4 pb-10 animate-slide-up md:p-8">
            <SubPageHeader title="Configuración" />
            <CurrencyCard />
            <DeleteDataCard />
        </div>
    );
};
