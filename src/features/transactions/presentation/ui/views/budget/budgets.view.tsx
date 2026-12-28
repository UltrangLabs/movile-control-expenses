import type { ReactElement } from "react";

import {
    calculateMonthlyExpenses,
    calculateMonthlyIncome,
    sumAmounts,
} from "src/core/adapters/calculations/di/calculations.dependencies";
import { currencyFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import { FormPanel } from "src/shared/ui/components/form-panel";
import { SubPageHeader } from "src/shared/ui/components/sub-page-header";

import { useAccountBalances } from "src/features/accounts/presentation/hooks/logic/accounts/use-account-balances.hook";
import { useCategoryBudgets } from "src/features/transactions/presentation/hooks/logic/budget/use-category-budgets.hook";
import { useCategoryLimitPanel } from "src/features/transactions/presentation/hooks/logic/budget/use-category-limit-panel.hook";
import { useGetBudget } from "src/features/transactions/presentation/hooks/use-cases/budget/get-budget.hook";
import { useGetTransactions } from "src/features/transactions/presentation/hooks/use-cases/transactions/get-transactions.hook";
import { BudgetCard } from "src/features/transactions/presentation/ui/components/budget/budget-card";
import { BudgetForm } from "src/features/transactions/presentation/ui/components/budget/budget-form";
import { CategoryBudgetItem } from "src/features/transactions/presentation/ui/components/budget/category-budget-item";
import { MonthSummary } from "src/features/transactions/presentation/ui/components/budget/month-summary";

export const BudgetsView = (): ReactElement => {
    const { totalNet } = useAccountBalances();
    const { data: transactions = [] } = useGetTransactions();
    const { data: budgetData } = useGetBudget();
    const { categoryBudgets, totalLimits } = useCategoryBudgets();
    const { editingId, handleEditOpen, handlePanelClose } = useCategoryLimitPanel();

    const budget = budgetData?.amount ?? 0;
    const spent = calculateMonthlyExpenses(transactions);
    const remainingBudget = sumAmounts([budget, -spent]);
    const editingCategory = categoryBudgets.find(({ category }) => category.id === editingId)?.category;

    const notices = [
        budget > 0 &&
            remainingBudget > 0 &&
            remainingBudget > totalNet &&
            `Te quedan ${currencyFormatHelper(remainingBudget)} de presupuesto, pero tienes ${currencyFormatHelper(totalNet)} entre todas tus cuentas.`,
        budget > 0 &&
            totalLimits > budget &&
            `Los máximos de tus categorías suman ${currencyFormatHelper(totalLimits)}, más que tu presupuesto mensual.`,
    ].filter((notice) => notice !== false);

    return (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-4 p-4 pb-10 animate-slide-up md:p-8">
            <SubPageHeader title="Presupuestos" />

            <MonthSummary totalNet={totalNet} income={calculateMonthlyIncome(transactions)} spent={spent} />

            <BudgetCard budget={budget} totalSpent={spent}>
                {notices.map((notice) => (
                    <p key={notice} className="w-full rounded-xl bg-surface-overlay p-3 text-sm text-white">
                        {notice}
                    </p>
                ))}
            </BudgetCard>

            <section>
                <h3 className="font-bold text-white">Máximo por categoría</h3>
                <p className="mb-3 mt-1 text-sm text-foreground-muted">
                    Elige cuánto quieres gastar al mes en cada una. Te avisamos desde el 80%.
                </p>
                <ul className="flex flex-col gap-3">
                    {categoryBudgets.map((categoryBudget) => (
                        <CategoryBudgetItem
                            key={categoryBudget.category.id}
                            categoryBudget={categoryBudget}
                            onEdit={handleEditOpen}
                        />
                    ))}
                </ul>
            </section>

            {editingCategory && (
                <FormPanel label={`Máximo de ${editingCategory.name}`} onClose={handlePanelClose}>
                    <BudgetForm
                        currentAmount={editingCategory.monthlyLimit ?? 0}
                        category={editingCategory}
                        onClose={handlePanelClose}
                    />
                </FormPanel>
            )}
        </div>
    );
};
