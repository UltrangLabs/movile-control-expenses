import { sumAmounts } from "src/core/adapters/calculations/domain/helpers/money.helper";

import { TRANSACTION_TYPE, type TransactionType } from "src/features/transactions/core/domain/enums/transaction.enum";

interface Movement {
    readonly type: TransactionType;
    readonly amount: number;
}

interface FundsCheck extends Movement {
    readonly totalNet: number;
    /** The same transaction before editing it, which is already part of the total. */
    readonly previous?: Movement;
}

const getEffect = ({ type, amount }: Movement): number => (type === TRANSACTION_TYPE.INCOME ? amount : -amount);

/** Money that can be spent, without counting the transaction that is being edited. */
export const calculateAvailableFunds = (totalNet: number, previous?: Movement): number => {
    return previous ? sumAmounts([totalNet, -getEffect(previous)]) : totalNet;
};

/** An account can be in debt, but only while the money of all the accounts together covers the expense. */
export const checkHasFunds = ({ totalNet, type, amount, previous }: FundsCheck): boolean => {
    if (type !== TRANSACTION_TYPE.EXPENSE) {
        return true;
    }

    const remaining = sumAmounts([calculateAvailableFunds(totalNet, previous), -amount]);

    // Correcting an old expense is allowed if it does not leave less money than before
    return remaining >= 0 || remaining >= totalNet;
};
