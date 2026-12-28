import type { ReactElement } from "react";

import { useExpenseNotices } from "src/features/transactions/presentation/hooks/logic/transaction/use-expense-notices.hook";

/** Tells how much can be spent before saving the expense. */
export const TransactionNotices = (): ReactElement => {
    const { hasFunds, fundsMessage, budgetMessage, isOverBudget } = useExpenseNotices();

    return (
        <div role="status" className="space-y-2 text-sm text-white empty:hidden">
            {fundsMessage && (
                <p className={`rounded-xl border p-3 ${hasFunds ? "border-border" : "border-danger font-semibold"}`}>
                    {fundsMessage}
                </p>
            )}
            {budgetMessage && (
                <p className={`rounded-xl border p-3 ${isOverBudget ? "border-danger font-semibold" : "border-border"}`}>
                    {budgetMessage}
                </p>
            )}
        </div>
    );
};
