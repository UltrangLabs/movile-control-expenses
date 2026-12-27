import type { ReactElement } from "react";

import { FormLayout } from "src/shared/ui/components/form-layout";
import { OptionGroup } from "src/shared/ui/components/option-group";
import { TextField } from "src/shared/ui/components/text-field";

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

interface AccountFormProps {
    readonly account: AccountEntity | undefined;
    readonly onClose: () => void;
}

export const AccountForm = ({ account, onClose: handleClose }: AccountFormProps): ReactElement => {
    const { values, isPending, errorMessage, ...handlers } = useAccountForm({ account, onClose: handleClose });
    const { handleNameChange, handleAmountChange, handleTypeChange, handleIconChange, handleDebtChange, handleFormSubmit } =
        handlers;

    return (
        <FormLayout
            title={account ? "Editar Cuenta" : "Nueva Cuenta"}
            submitLabel="Guardar Cuenta"
            isPending={isPending}
            errorMessage={errorMessage}
            onSubmit={handleFormSubmit}
            onClose={handleClose}
        >
            <TextField
                id="account-name"
                label="Nombre"
                value={values.name}
                placeholder="Ej. Cuenta de ahorros"
                onChange={handleNameChange}
            />

            <div>
                <p className="mb-2 text-xs font-medium text-foreground-muted">Tipo</p>
                <OptionGroup label="Tipo" options={TYPE_OPTIONS} selectedValue={values.type} onSelect={handleTypeChange} />
            </div>

            <AccountIconPicker selectedIcon={values.icon} onSelect={handleIconChange} />

            <div className="flex flex-col gap-3">
                <TextField
                    id="account-balance"
                    label="Saldo inicial"
                    value={values.amount}
                    placeholder="0.00"
                    inputMode="decimal"
                    onChange={handleAmountChange}
                />
                <OptionGroup
                    label="Estado del saldo"
                    options={BALANCE_OPTIONS}
                    selectedValue={values.isDebt}
                    onSelect={handleDebtChange}
                />
            </div>
        </FormLayout>
    );
};
