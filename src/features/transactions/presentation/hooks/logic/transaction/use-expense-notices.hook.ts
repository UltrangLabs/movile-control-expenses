import { useContext } from "react";

import { calculateMonthlyExpenses, sumAmounts } from "src/core/adapters/calculations/di/calculations.dependencies";
import { currencyFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import { checkIsCurrentMonth } from "src/core/adapters/calculations/domain/helpers/current-month.helper";

import { BUDGET_STATUS } from "src/features/transactions/core/domain/enums/budget-status.enum";
import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";
import { calculateAvailableFunds, checkHasFunds } from "src/features/transactions/core/domain/helpers/available-funds.helper";
import { calculateBudgetProgress } from "src/features/transactions/core/domain/helpers/budget-progress.helper";

import { useAccountBalances } from "src/features/accounts/presentation/hooks/logic/accounts/use-account-balances.hook";
import { TransactionFormContext } from "src/features/transactions/presentation/context/transaction-form.context";
import { getBudgetMessage } from "src/features/transactions/presentation/helpers/budget-message.helper";
import { useGetTransactions } from "src/features/transactions/presentation/hooks/use-cases/transactions/get-transactions.hook";

export interface UseExpenseNoticesReturn {
    hasFunds: boolean;
    /** Money of all the accounts together. */
    fundsMessage: string;
    /** Empty when the category has no maximum or the expense is from another month. */
    budgetMessage: string;
    isOverBudget: boolean;
}

export const useExpenseNotices = (): UseExpenseNoticesReturn => {
    const { state, categories, transaction } = useContext(TransactionFormContext);
    const { totalNet } = useAccountBalances();
    const { data: transactions = [] } = useGetTransactions();

    if (state.txType !== TRANSACTION_TYPE.EXPENSE) {
        return { hasFunds: true, fundsMessage: "", budgetMessage: "", isOverBudget: false };
    }

    const amount = Number(state.amount) || 0;
    const available = calculateAvailableFunds(totalNet, transaction);
    const hasFunds = available > 0 && checkHasFunds({ totalNet, type: state.txType, amount, previous: transaction });

    // Without a choice, the form highlights the first category
    const category = categories.find(({ id }) => id === state.categoryId) ?? categories[0];
    const isThisMonth = checkIsCurrentMonth(new Date(`${state.date}T00:00`));

    // The transaction that is being edited is counted with its new amount
    const otherExpenses = transactions.filter(({ id, categoryId }) => id !== transaction?.id && categoryId === category?.id);
    const progress =
        category?.monthlyLimit && isThisMonth
            ? calculateBudgetProgress(sumAmounts([calculateMonthlyExpenses(otherExpenses), amount]), category.monthlyLimit)
            : null;

    return {
        hasFunds,
        fundsMessage:
            available > 0
                ? `Tienes ${currencyFormatHelper(available)} entre todas tus cuentas`
                : "No tienes dinero en tus cuentas. Registra primero un ingreso.",
        budgetMessage: progress ? `${category.name} este mes: ${getBudgetMessage(progress).toLowerCase()}` : "",
        isOverBudget: progress?.status === BUDGET_STATUS.EXCEEDED,
    };
};
