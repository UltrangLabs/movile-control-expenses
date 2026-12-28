import { type ChangeEvent, type SyntheticEvent, useState } from "react";

import { checkIsAmountInput, parseAmountInput } from "src/shared/helpers/amount-input.helper";
import { getErrorMessage } from "src/shared/helpers/error-message.helper";

import { useSaveBudget } from "src/features/transactions/presentation/hooks/use-cases/budget/save-budget.hook";

interface UseBudgetFormProps {
    readonly currentAmount: number;
    readonly categoryId: string | undefined;
    readonly onClose: () => void;
}

interface UseBudgetFormReturn {
    amount: string;
    isPending: boolean;
    errorMessage: string;
    handleAmountChange: (event: ChangeEvent<HTMLInputElement>) => void;
    handleFormSubmit: (event: SyntheticEvent) => void;
}

export const useBudgetForm = ({ currentAmount, categoryId, onClose }: UseBudgetFormProps): UseBudgetFormReturn => {
    const [amount, setAmount] = useState(currentAmount > 0 ? String(currentAmount) : "");
    const { executeMutation, isPending, errorDetails } = useSaveBudget({ categoryId, onSuccess: onClose });

    const handleAmountChange = (event: ChangeEvent<HTMLInputElement>): void => {
        if (checkIsAmountInput(event.target.value)) {
            setAmount(event.target.value);
        }
    };

    const handleFormSubmit = (event: SyntheticEvent): void => {
        event.preventDefault();
        executeMutation(parseAmountInput(amount));
    };

    return {
        amount,
        isPending,
        errorMessage: errorDetails ? getErrorMessage(errorDetails) : "",
        handleAmountChange,
        handleFormSubmit,
    };
};
