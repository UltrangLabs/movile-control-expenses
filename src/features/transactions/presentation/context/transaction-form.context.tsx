import { createContext, type Dispatch } from "react";

import type { AccountWithBalance } from "src/features/accounts/core/domain/interfaces/account-with-balance.interface";
import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";

import type {
    TransactionFormActions,
    TransactionFormState,
} from "src/features/transactions/presentation/reducers/transaction-form.reducer";

export type TransactionFormContextProps = {
    state: TransactionFormState;
    dispatch: Dispatch<TransactionFormActions>;
    categories: CategoryEntity[];
    accounts: AccountWithBalance[];
    /** Transaction being edited. It is missing when creating a new one. */
    transaction: TransactionEntity | undefined;
    onClose: () => void;
};

export const TransactionFormContext = createContext<TransactionFormContextProps>(null!);
