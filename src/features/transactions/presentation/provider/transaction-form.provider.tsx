import { type ReactNode, useMemo, useReducer } from "react";

import { formatDateInputValue } from "src/shared/helpers/date-input.helper";

import type { AccountWithBalance } from "src/features/accounts/core/domain/interfaces/account-with-balance.interface";
import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";

import { TransactionFormContext } from "src/features/transactions/presentation/context/transaction-form.context";
import { useGetCategories } from "src/features/transactions/presentation/hooks/use-cases/categories/get-categories.hook";
import type { TransactionFormState } from "src/features/transactions/presentation/reducers/transaction-form.reducer";
import { transactionFormReducer } from "src/features/transactions/presentation/reducers/transaction-form.reducer";

interface TransactionFormProviderProps {
    readonly children: ReactNode;
    readonly accounts: AccountWithBalance[];
    readonly transaction: TransactionEntity | undefined;
    readonly onClose: () => void;
}

const getInitialState = (accounts: AccountWithBalance[], transaction?: TransactionEntity): TransactionFormState => {
    const defaultState: TransactionFormState = {
        txType: TRANSACTION_TYPE.EXPENSE,
        amount: "",
        categoryId: "",
        description: "",
        date: formatDateInputValue(new Date()),
        selectedAccount: accounts[0]?.id ?? "",
        isAccountOpen: false,
        error: "",
    };

    if (!transaction) {
        return defaultState;
    }

    return {
        ...defaultState,
        txType: transaction.type,
        amount: String(transaction.amount),
        categoryId: transaction.categoryId,
        // The category name is the default description, so it must follow a category change
        description: transaction.description === transaction.categoryName ? "" : transaction.description,
        date: formatDateInputValue(transaction.date),
        selectedAccount: transaction.accountId,
    };
};

export const TransactionFormProvider = (props: TransactionFormProviderProps) => {
    const { children, accounts, transaction, onClose } = props;
    const { data: categories = [] } = useGetCategories();

    const [state, dispatch] = useReducer(transactionFormReducer, null, () => getInitialState(accounts, transaction));

    const contextValue = useMemo(
        () => ({ state, dispatch, categories, accounts, transaction, onClose }),
        [state, dispatch, categories, accounts, transaction, onClose],
    );

    return <TransactionFormContext.Provider value={contextValue}>{children}</TransactionFormContext.Provider>;
};
