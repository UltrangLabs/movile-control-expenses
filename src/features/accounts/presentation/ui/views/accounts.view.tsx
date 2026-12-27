import { useState } from "react";
import { Plus, TrendingDown, TrendingUp } from "lucide-react";

import {
    calculateMonthlyExpenses,
    calculateMonthlyIncome,
    calculateTotalNet,
} from "src/core/adapters/calculations/di/calculations.dependencies";
import { currencyFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import { ICON_SIZES } from "src/shared/constants/theme.constant";
import { FormPanel } from "src/shared/ui/components/form-panel";

import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";

import { useAccountPanel } from "src/features/accounts/presentation/hooks/logic/accounts/use-account-panel.hook";
import { useGetAccounts } from "src/features/accounts/presentation/hooks/use-cases/accounts/get-accounts.hook";
import { AccountCard } from "src/features/accounts/presentation/ui/components/accounts/account-card";
import { AccountForm } from "src/features/accounts/presentation/ui/components/accounts/account-form";
import { DeleteAccountDialog } from "src/features/accounts/presentation/ui/components/accounts/delete-account-dialog";
import { useGetTransactions } from "src/features/transactions/presentation/hooks/use-cases/transactions/get-transactions.hook";

export function AccountsView() {
    const { data: accounts = [] } = useGetAccounts();
    const { data: transactions = [] } = useGetTransactions();
    const totalNet = calculateTotalNet(accounts);
    const totalIn = calculateMonthlyIncome(transactions);
    const totalOut = calculateMonthlyExpenses(transactions);

    const { isCreating, editingId, handleCreateOpen, handleEditOpen, handlePanelClose } = useAccountPanel();
    const [deletingId, setDeletingId] = useState<string | null>(null);

    const editingAccount = accounts.find((account) => account.id === editingId);
    const deletingAccount = accounts.find((account) => account.id === deletingId);

    const getAccountTransactions = (accountId: string): TransactionEntity[] => {
        return transactions.filter((transaction) => transaction.accountId === accountId);
    };

    const handleDeleteOpen = (accountId: string): void => setDeletingId(accountId);
    const handleDeleteClose = (): void => setDeletingId(null);

    return (
        <div className="flex flex-col gap-5 p-4 md:p-8 pb-6 animate-slide-up max-w-4xl mx-auto w-full">
            {/* Net worth card */}
            <div className="rounded-2xl p-5" style={{ background: "#1a5862", border: "1px solid rgba(38,160,155,0.25)" }}>
                <p className="text-xs font-medium mb-1" style={{ color: "#85c9c0" }}>
                    Patrimonio Neto
                </p>
                <p className="text-3xl font-bold mb-4" style={{ color: totalNet >= 0 ? "#39b8a2" : "#ef4444" }}>
                    {currencyFormatHelper(totalNet)}
                </p>

                {/* Income / expenses row */}
                <div className="grid grid-cols-2 gap-3">
                    <div className="flex items-center gap-2">
                        <div
                            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{ background: "rgba(57,184,162,0.15)" }}
                        >
                            <TrendingUp size={14} color="#39b8a2" />
                        </div>
                        <div>
                            <p className="text-[10px]" style={{ color: "#85c9c0" }}>
                                Ingresos del mes
                            </p>
                            <p className="text-sm font-bold" style={{ color: "#39b8a2" }}>
                                +{currencyFormatHelper(totalIn)}
                            </p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <div
                            className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
                            style={{ background: "rgba(239,68,68,0.15)" }}
                        >
                            <TrendingDown size={14} color="#ef4444" />
                        </div>
                        <div>
                            <p className="text-[10px]" style={{ color: "#85c9c0" }}>
                                Gastos del mes
                            </p>
                            <p className="text-sm font-bold" style={{ color: "#ef4444" }}>
                                -{currencyFormatHelper(totalOut)}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Accounts list */}
            <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-white">Mis Cuentas</h2>
                <button
                    type="button"
                    onClick={handleCreateOpen}
                    aria-label="Nueva cuenta"
                    className="flex min-h-11 items-center gap-1.5 rounded-full border border-border-strong px-4 text-sm font-medium text-primary-light"
                >
                    <Plus size={ICON_SIZES.small} />
                    Nueva
                </button>
            </div>

            {accounts.length === 0 ? (
                <p className="rounded-2xl border border-border bg-surface p-6 text-center text-sm text-foreground-muted">
                    Aún no tienes cuentas. Crea una para registrar tus gastos.
                </p>
            ) : (
                <ul className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                    {accounts.map((account) => (
                        <AccountCard
                            key={account.id}
                            account={account}
                            transactions={getAccountTransactions(account.id)}
                            onEdit={handleEditOpen}
                            onDelete={handleDeleteOpen}
                        />
                    ))}
                </ul>
            )}

            {(isCreating || editingAccount) && (
                <FormPanel label={editingAccount ? "Editar cuenta" : "Nueva cuenta"} onClose={handlePanelClose}>
                    <AccountForm account={editingAccount} onClose={handlePanelClose} />
                </FormPanel>
            )}

            {deletingAccount && (
                <DeleteAccountDialog
                    account={deletingAccount}
                    hasTransactions={getAccountTransactions(deletingAccount.id).length > 0}
                    onClose={handleDeleteClose}
                />
            )}
        </div>
    );
}
