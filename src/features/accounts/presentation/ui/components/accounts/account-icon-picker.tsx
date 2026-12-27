import type { ReactElement } from "react";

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

interface AccountIconPickerProps {
    readonly selectedIcon: string;
    readonly onSelect: (icon: AccountIcon) => void;
}

export const AccountIconPicker = ({ selectedIcon, onSelect }: AccountIconPickerProps): ReactElement => {
    return (
        <div role="group" aria-label="Ícono" className="grid grid-cols-4 gap-3">
            {Object.values(ACCOUNT_ICON).map((icon) => {
                const isSelected = icon === selectedIcon;
                const handleIconClick = (): void => onSelect(icon);

                return (
                    <button
                        key={icon}
                        type="button"
                        onClick={handleIconClick}
                        aria-label={ICON_LABELS[icon]}
                        aria-pressed={isSelected}
                        className={`h-14 rounded-2xl border-2 bg-surface text-2xl transition-colors ${
                            isSelected ? "border-primary-light" : "border-transparent"
                        }`}
                    >
                        {icon}
                    </button>
                );
            })}
        </div>
    );
};
