import type { ChangeEvent, SyntheticEvent } from "react";
import { useState } from "react";

import { checkIsAmountInput, parseAmountInput } from "src/shared/helpers/amount-input.helper";
import { getErrorMessage } from "src/shared/helpers/error-message.helper";

import type { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import { ACCOUNT_ICON, type AccountIcon } from "src/features/accounts/core/domain/enums/account-icon.enum";
import { ACCOUNT_TYPE, type AccountType } from "src/features/accounts/core/domain/enums/account-type.enum";

import { useSaveAccount } from "src/features/accounts/presentation/hooks/use-cases/accounts/save-account.hook";

interface AccountFormValues {
    name: string;
    type: AccountType;
    icon: string;
    amount: string;
    isDebt: boolean;
}

interface UseAccountFormProps {
    readonly account: AccountEntity | undefined;
    readonly onClose: () => void;
}

export interface UseAccountFormReturn {
    values: AccountFormValues;
    isPending: boolean;
    errorMessage: string;
    handleNameChange: (event: ChangeEvent<HTMLInputElement>) => void;
    handleAmountChange: (event: ChangeEvent<HTMLInputElement>) => void;
    handleTypeChange: (type: AccountType) => void;
    handleIconChange: (icon: AccountIcon) => void;
    handleDebtChange: (isDebt: boolean) => void;
    handleFormSubmit: (event: SyntheticEvent) => void;
}

const getInitialValues = (account: AccountEntity | undefined): AccountFormValues => {
    const initialBalance = account?.initialBalance ?? 0;

    return {
        name: account?.name ?? "",
        type: account?.type ?? ACCOUNT_TYPE.CASH,
        icon: account?.icon ?? ACCOUNT_ICON.CASH,
        amount: account ? String(Math.abs(initialBalance)) : "",
        isDebt: initialBalance < 0,
    };
};

const parseBalance = ({ amount, isDebt }: AccountFormValues): number => {
    // An empty amount means that the account starts from zero
    const balance = parseAmountInput(amount);

    return isDebt && balance > 0 ? -balance : balance;
};

export const useAccountForm = ({ account, onClose }: UseAccountFormProps): UseAccountFormReturn => {
    const [values, setValues] = useState<AccountFormValues>(() => getInitialValues(account));
    const { executeMutation, isPending, errorDetails } = useSaveAccount({ accountId: account?.id, onSuccess: onClose });

    const updateValues = (changes: Partial<AccountFormValues>): void => {
        setValues((currentValues) => ({ ...currentValues, ...changes }));
    };

    const handleAmountChange = (event: ChangeEvent<HTMLInputElement>): void => {
        const amount = event.target.value;

        if (checkIsAmountInput(amount)) {
            updateValues({ amount });
        }
    };

    const handleFormSubmit = (event: SyntheticEvent): void => {
        event.preventDefault();

        const { name, type, icon } = values;
        executeMutation({ name, type, icon, initialBalance: parseBalance(values) });
    };

    return {
        values,
        isPending,
        errorMessage: errorDetails ? getErrorMessage(errorDetails) : "",
        handleNameChange: (event) => updateValues({ name: event.target.value }),
        handleAmountChange,
        handleTypeChange: (type) => updateValues({ type }),
        handleIconChange: (icon) => updateValues({ icon }),
        handleDebtChange: (isDebt) => updateValues({ isDebt }),
        handleFormSubmit,
    };
};
