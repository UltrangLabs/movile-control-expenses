import type { ReactElement } from "react";

import { OptionGrid } from "src/shared/ui/components/option-grid";

import { ACCOUNT_ICON, type AccountIcon } from "src/features/accounts/core/domain/enums/account-icon.enum";

const ICON_LABELS: Record<AccountIcon, string> = {
    [ACCOUNT_ICON.CASH]: "Billetes",
    [ACCOUNT_ICON.BANK]: "Banco",
    [ACCOUNT_ICON.CARD]: "Tarjeta",
    [ACCOUNT_ICON.SAVINGS]: "Alcancía",
    [ACCOUNT_ICON.MONEY_BAG]: "Bolsa de dinero",
    [ACCOUNT_ICON.PHONE]: "Teléfono",
    [ACCOUNT_ICON.HOME]: "Casa",
    [ACCOUNT_ICON.TRAVEL]: "Viaje",
};

const ICON_OPTIONS = Object.values(ACCOUNT_ICON).map((icon) => ({ value: icon, label: ICON_LABELS[icon], content: icon }));

interface AccountIconPickerProps {
    readonly selectedIcon: string;
    readonly onSelect: (icon: AccountIcon) => void;
}

export const AccountIconPicker = ({ selectedIcon, onSelect: handleSelect }: AccountIconPickerProps): ReactElement => {
    return <OptionGrid label="Ícono" options={ICON_OPTIONS} selectedValue={selectedIcon} onSelect={handleSelect} />;
};
