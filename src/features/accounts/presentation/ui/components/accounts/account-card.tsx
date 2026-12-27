import type { ReactElement } from "react";
import { Pencil, Trash2, TrendingDown, TrendingUp } from "lucide-react";

import { calculateMonthlyExpenses, calculateMonthlyIncome } from "src/core/adapters/calculations/di/calculations.dependencies";
import { currencyFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import { ICON_SIZES } from "src/shared/constants/theme.constant";

import type { AccountWithBalance } from "src/features/accounts/core/domain/interfaces/account-with-balance.interface";
import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";

import { ACCOUNT_TYPE_LABELS } from "src/features/accounts/presentation/constants/account-type-labels.constant";

const ACTION_CLASS_NAME = "flex h-11 w-11 items-center justify-center rounded-full";

interface AccountCardProps {
    readonly account: AccountWithBalance;
    readonly transactions: TransactionEntity[];
    readonly onEdit: (accountId: string) => void;
    readonly onDelete: (accountId: string) => void;
}

export const AccountCard = (props: AccountCardProps): ReactElement => {
    const { account, transactions, onEdit, onDelete } = props;

    const handleEditClick = (): void => onEdit(account.id);
    const handleDeleteClick = (): void => onDelete(account.id);

    return (
        <li className="rounded-2xl border border-border bg-surface p-4">
            <div className="flex items-center gap-3">
                <span
                    aria-hidden="true"
                    className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-primary-muted text-2xl"
                >
                    {account.icon}
                </span>
                <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-white">{account.name}</p>
                    <p className="text-xs text-foreground-muted">{ACCOUNT_TYPE_LABELS[account.type]}</p>
                </div>
                <p className={`text-lg font-bold ${account.balance < 0 ? "text-danger" : "text-success"}`}>
                    {currencyFormatHelper(account.balance)}
                </p>
            </div>

            <div className="mt-3 flex items-center gap-3 border-t border-border pt-2 text-xs text-foreground-muted">
                <span className="flex items-center gap-1.5">
                    <TrendingUp size={ICON_SIZES.small} aria-label="Ingresos del mes" className="text-success" />
                    {currencyFormatHelper(calculateMonthlyIncome(transactions))}
                </span>
                <span className="flex items-center gap-1.5">
                    <TrendingDown size={ICON_SIZES.small} aria-label="Gastos del mes" className="text-danger" />
                    {currencyFormatHelper(calculateMonthlyExpenses(transactions))}
                </span>
                <div className="ml-auto flex">
                    <button
                        type="button"
                        onClick={handleEditClick}
                        aria-label={`Editar ${account.name}`}
                        className={`${ACTION_CLASS_NAME} text-primary-light`}
                    >
                        <Pencil size={ICON_SIZES.medium} />
                    </button>
                    <button
                        type="button"
                        onClick={handleDeleteClick}
                        aria-label={`Eliminar ${account.name}`}
                        className={`${ACTION_CLASS_NAME} text-danger`}
                    >
                        <Trash2 size={ICON_SIZES.medium} />
                    </button>
                </div>
            </div>
        </li>
    );
};
