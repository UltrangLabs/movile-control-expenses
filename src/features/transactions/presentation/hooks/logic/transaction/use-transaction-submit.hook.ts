import { useContext } from "react";

import { getErrorMessage } from "src/shared/helpers/error-message.helper";

import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";

import { TransactionFormContext } from "src/features/transactions/presentation/context/transaction-form.context";
import { useExpenseNotices } from "src/features/transactions/presentation/hooks/logic/transaction/use-expense-notices.hook";
import { useCreateTransaction } from "src/features/transactions/presentation/hooks/use-cases/transactions/create-transaction.hook";
import { useUpdateTransaction } from "src/features/transactions/presentation/hooks/use-cases/transactions/update-transaction.hook";

const TIME_STRING_LENGTH = 8;

export interface UseTransactionSubmitReturn {
    isExpense: boolean;
    isSaveDisabled: boolean;
    buttonText: string;
    errorMessage: string;
    handleSaveClick: () => void;
}

/** Joins the day chosen in the form with the time of another date. */
const createDateWithTime = (day: string, timeSource: Date): Date => {
    return new Date(`${day}T${timeSource.toTimeString().slice(0, TIME_STRING_LENGTH)}`);
};

export const useTransactionSubmit = (): UseTransactionSubmitReturn => {
    const { state, dispatch, categories, transaction, onClose } = useContext(TransactionFormContext);
    const createMutation = useCreateTransaction({ onClose });
    const updateMutation = useUpdateTransaction({ onClose });
    const { isPending, errorDetails } = transaction ? updateMutation : createMutation;

    const { hasFunds } = useExpenseNotices();

    const amount = Number.parseFloat(state.amount);
    const isSaveDisabled = isPending || !(amount > 0) || !hasFunds;
    const isExpense = state.txType === TRANSACTION_TYPE.EXPENSE;

    const submitError = errorDetails ? getErrorMessage(errorDetails) : "";
    const typeLabel = isExpense ? "Gasto" : "Ingreso";

    const handleSaveClick = (): void => {
        // Without a choice, the form highlights the first category
        const selectedCategory = state.categoryId ? categories.find(({ id }) => id === state.categoryId) : categories[0];

        if (!selectedCategory) {
            dispatch({ type: "set-error", payload: { error: "Selecciona una categoría" } });
            return;
        }

        dispatch({ type: "set-error", payload: { error: "" } });

        const transactionData = {
            type: state.txType,
            amount,
            categoryId: selectedCategory.id,
            description: state.description,
            accountId: state.selectedAccount,
            date: createDateWithTime(state.date, transaction?.date ?? new Date()),
        };

        if (transaction) {
            updateMutation.executeMutation({ id: transaction.id, data: transactionData });
            return;
        }

        createMutation.executeMutation(transactionData);
    };

    return {
        isExpense,
        isSaveDisabled,
        buttonText: isPending ? "Guardando..." : `Guardar ${typeLabel}`,
        errorMessage: state.error || submitError,
        handleSaveClick,
    };
};
