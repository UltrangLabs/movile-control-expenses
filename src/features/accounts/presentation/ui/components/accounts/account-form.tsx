import type { ReactElement } from "react";
import { X } from "lucide-react";

import { ICON_SIZES } from "src/shared/constants/theme.constant";
import { OptionGroup } from "src/shared/ui/components/option-group";

import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import { ACCOUNT_TYPE } from "src/features/accounts/core/domain/enums/account-type.enum";

import { ACCOUNT_TYPE_LABELS } from "src/features/accounts/presentation/constants/account-type-labels.constant";
import { useAccountForm } from "src/features/accounts/presentation/hooks/logic/accounts/use-account-form.hook";
import { AccountIconPicker } from "src/features/accounts/presentation/ui/components/accounts/account-icon-picker";

const TYPE_OPTIONS = Object.values(ACCOUNT_TYPE).map((type) => ({ value: type, label: ACCOUNT_TYPE_LABELS[type] }));

const BALANCE_OPTIONS = [
    { value: false, label: "A favor" },
    { value: true, label: "En deuda" },
];

const LABEL_CLASS_NAME = "mb-2 block text-xs font-medium text-foreground-muted";
const INPUT_CLASS_NAME =
    "w-full rounded-2xl border border-border-strong bg-surface p-4 text-base text-white outline-none placeholder:text-foreground-muted focus:border-primary-light";

interface AccountFormProps {
    readonly account: AccountEntity | undefined;
    readonly onClose: () => void;
}

export const AccountForm = ({ account, onClose: handleClose }: AccountFormProps): ReactElement => {
    const { values, isPending, errorMessage, ...handlers } = useAccountForm({ account, onClose: handleClose });
    const { handleNameChange, handleAmountChange, handleTypeChange, handleIconChange, handleDebtChange, handleFormSubmit } =
        handlers;

    return (
        <form onSubmit={handleFormSubmit} className="flex min-h-full flex-col gap-5 px-5 pb-8 pt-10">
            <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-white">{account ? "Editar Cuenta" : "Nueva Cuenta"}</h2>
                <button
                    type="button"
                    onClick={handleClose}
                    aria-label="Cerrar"
                    className="flex h-11 w-11 items-center justify-center rounded-full"
                >
                    <X size={ICON_SIZES.large} />
                </button>
            </div>

            <div>
                <label htmlFor="account-name" className={LABEL_CLASS_NAME}>
                    Nombre
                </label>
                <input
                    id="account-name"
                    type="text"
                    value={values.name}
                    onChange={handleNameChange}
                    placeholder="Ej. Cuenta de ahorros"
                    autoComplete="off"
                    className={INPUT_CLASS_NAME}
                />
            </div>

            <div>
                <p className={LABEL_CLASS_NAME}>Tipo</p>
                <OptionGroup label="Tipo" options={TYPE_OPTIONS} selectedValue={values.type} onSelect={handleTypeChange} />
            </div>

            <div>
                <p className={LABEL_CLASS_NAME}>Ícono</p>
                <AccountIconPicker selectedIcon={values.icon} onSelect={handleIconChange} />
            </div>

            <div className="flex flex-col gap-3">
                <label htmlFor="account-balance" className={`${LABEL_CLASS_NAME} -mb-1`}>
                    Saldo inicial
                </label>
                <OptionGroup
                    label="Estado del saldo"
                    options={BALANCE_OPTIONS}
                    selectedValue={values.isDebt}
                    onSelect={handleDebtChange}
                />
                <input
                    id="account-balance"
                    type="text"
                    inputMode="decimal"
                    value={values.amount}
                    onChange={handleAmountChange}
                    placeholder="0.00"
                    autoComplete="off"
                    className={INPUT_CLASS_NAME}
                />
            </div>

            <div className="mt-auto">
                {errorMessage && (
                    <p role="alert" className="mb-3 text-center text-sm text-danger">
                        {errorMessage}
                    </p>
                )}
                <button
                    type="submit"
                    disabled={isPending}
                    className="w-full rounded-2xl bg-primary py-4 text-base font-bold text-white disabled:opacity-50"
                >
                    {isPending ? "Guardando..." : "Guardar Cuenta"}
                </button>
            </div>
        </form>
    );
};
