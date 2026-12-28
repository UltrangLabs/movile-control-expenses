import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowDownRight, ChevronRight, Eye, EyeOff, Wallet } from "lucide-react";

import {
    calculateMonthlyExpenses,
    calculateMonthlyIncome,
    sumAmounts,
} from "src/core/adapters/calculations/di/calculations.dependencies";
import { currencyFormatHelper } from "src/core/adapters/format/di/format.dependencies";
import { APP_PATHS } from "src/core/common/presentation/routes/routes";

import { useAccountBalances } from "src/features/accounts/presentation/hooks/logic/accounts/use-account-balances.hook";
import { useTransactionPanel } from "src/features/transactions/presentation/hooks/logic/transaction/use-transaction-panel.hook";
import { useGetBudget } from "src/features/transactions/presentation/hooks/use-cases/budget/get-budget.hook";
import { useGetTransactions } from "src/features/transactions/presentation/hooks/use-cases/transactions/get-transactions.hook";
import { BudgetCard } from "src/features/transactions/presentation/ui/components/budget/budget-card";
import { CategoryBudgetsLink } from "src/features/transactions/presentation/ui/components/budget/category-budgets-link";
import { TransactionList } from "src/features/transactions/presentation/ui/components/transaction/transaction-list";
import { TransactionPanel } from "src/features/transactions/presentation/ui/components/transaction/transaction-panel";

const RECENT_EXPENSES_LIMIT = 5;

export function DashboardView() {
    const navigate = useNavigate();
    const { accounts, totalNet } = useAccountBalances();
    const { data: transactions = [] } = useGetTransactions();

    const [isBalanceVisible, setIsBalanceVisible] = useState<boolean>(true);
    const { handleCreateOpen: handleNewExpenseClick } = useTransactionPanel();
    const { data: budgetData } = useGetBudget();
    const budget = budgetData?.amount ?? 0;

    const totalSpent = calculateMonthlyExpenses(transactions);
    const totalIncome = calculateMonthlyIncome(transactions);
    const available = sumAmounts([totalIncome, -totalSpent]);

    const recentExpenses = transactions
        .filter((t) => {
            return t.type === "expense";
        })
        .toSorted((first, second) => second.date.getTime() - first.date.getTime())
        .slice(0, RECENT_EXPENSES_LIMIT);

    const handleToggleBalance = () => {
        setIsBalanceVisible((prev) => {
            return !prev;
        });
    };

    const handleViewAccountsClick = () => {
        navigate(APP_PATHS.ACCOUNTS);
    };

    const handleViewAllExpensesClick = () => {
        navigate(APP_PATHS.TRANSACTIONS);
    };

    return (
        <div className="p-4 md:p-8 pb-6 animate-slide-up">
            <TransactionPanel />

            {/* One column on phones, two on large tablets */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                {/* Left / top column */}
                <div className="lg:col-span-2 flex flex-col gap-5">
                    {/* Patrimony header */}
                    <div className="rounded-2xl p-5" style={{ background: "#1a5862", border: "1px solid rgba(38,160,155,0.2)" }}>
                        <div className="flex items-center justify-between mb-1">
                            <p className="text-sm font-medium" style={{ color: "#85c9c0" }}>
                                Patrimonio Total
                            </p>
                            <button
                                onClick={handleToggleBalance}
                                aria-label={isBalanceVisible ? "Ocultar saldo" : "Mostrar saldo"}
                                className="p-1 rounded-full hover:bg-white/10 transition-colors"
                            >
                                {isBalanceVisible ? <Eye size={16} color="#85c9c0" /> : <EyeOff size={16} color="#85c9c0" />}
                            </button>
                        </div>
                        <p className="text-3xl font-bold text-white mb-3">
                            {isBalanceVisible ? currencyFormatHelper(totalNet) : "•••••"}
                        </p>
                        <button
                            type="button"
                            onClick={handleViewAccountsClick}
                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-colors hover:bg-white/10"
                            style={{ background: "rgba(38,160,155,0.15)", color: "#39b8a2" }}
                        >
                            Todas las cuentas
                            <ChevronRight size={12} />
                        </button>
                    </div>

                    {/* Summary stat cards */}
                    <div className="grid grid-cols-2 gap-3">
                        <div
                            className="p-4 rounded-2xl"
                            style={{ background: "#1a5862", border: "1px solid rgba(239,68,68,0.2)" }}
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <div
                                    className="w-7 h-7 rounded-full flex items-center justify-center"
                                    style={{ background: "rgba(239,68,68,0.15)" }}
                                >
                                    <ArrowDownRight size={14} color="#ef4444" />
                                </div>
                                <span className="text-xs font-medium" style={{ color: "#85c9c0" }}>
                                    Gastado
                                </span>
                            </div>
                            <p className="text-base font-bold" style={{ color: "#ef4444" }}>
                                {currencyFormatHelper(totalSpent)}
                            </p>
                            <p className="text-[10px] mt-0.5" style={{ color: "#85c9c0" }}>
                                {budget > 0 ? `de ${currencyFormatHelper(budget)}` : "este mes"}
                            </p>
                        </div>

                        <div
                            className="p-4 rounded-2xl"
                            style={{ background: "#1a5862", border: "1px solid rgba(57,184,162,0.2)" }}
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <div
                                    className="w-7 h-7 rounded-full flex items-center justify-center"
                                    style={{ background: "rgba(57,184,162,0.15)" }}
                                >
                                    <Wallet size={14} color="#39b8a2" />
                                </div>
                                <span className="text-xs font-medium" style={{ color: "#85c9c0" }}>
                                    Disponible
                                </span>
                            </div>
                            <p className="text-base font-bold" style={{ color: available >= 0 ? "#39b8a2" : "#ef4444" }}>
                                {currencyFormatHelper(available)}
                            </p>
                            <p className="text-[10px] mt-0.5" style={{ color: "#85c9c0" }}>
                                este mes
                            </p>
                        </div>
                    </div>

                    {/* Recent expenses */}
                    <div>
                        <div className="flex items-center justify-between mb-3">
                            <h2 className="text-base font-bold text-white">Gastos Recientes</h2>
                            <button
                                onClick={handleViewAllExpensesClick}
                                className="text-xs font-medium transition-colors hover:opacity-80"
                                style={{ color: "#39b8a2" }}
                            >
                                Ver todos
                            </button>
                        </div>
                        <TransactionList transactions={recentExpenses} />
                    </div>

                    {/* New expense CTA */}
                    <button
                        onClick={handleNewExpenseClick}
                        className="w-full py-4 rounded-2xl font-semibold text-white text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98] hover:brightness-110"
                        style={{
                            background: "linear-gradient(135deg, #39b8a2, #26a09b)",
                            boxShadow: "0 4px 20px rgba(38,160,155,0.35)",
                        }}
                    >
                        + Nuevo Gasto
                    </button>
                </div>

                {/* Budget and accounts */}
                <div className="flex flex-col gap-5">
                    <BudgetCard budget={budget} totalSpent={totalSpent}>
                        <CategoryBudgetsLink />
                    </BudgetCard>

                    {/* Account quick list */}
                    <div className="rounded-2xl p-5" style={{ background: "#1a5862", border: "1px solid rgba(38,160,155,0.2)" }}>
                        <p className="text-sm font-semibold text-white mb-3">Cuentas</p>
                        <div className="space-y-2">
                            {accounts.map((acc) => {
                                return (
                                    <div key={acc.id} className="flex items-center gap-3">
                                        <span className="text-xl" aria-hidden="true">
                                            {acc.icon}
                                        </span>
                                        <span className="flex-1 text-xs text-white truncate">{acc.name}</span>
                                        <span
                                            className="text-xs font-semibold"
                                            style={{ color: acc.balance >= 0 ? "#39b8a2" : "#ef4444" }}
                                        >
                                            {currencyFormatHelper(acc.balance)}
                                        </span>
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
