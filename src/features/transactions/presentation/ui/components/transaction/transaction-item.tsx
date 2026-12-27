import type { ReactElement } from "react";

import { currencyFormatHelper, dateFormatHelper, timeFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import { CATEGORY_COLOR } from "src/features/transactions/core/domain/enums/category-color.enum";
import { CATEGORY_ICON } from "src/features/transactions/core/domain/enums/category-icon.enum";
import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";

import { CategoryIconImage } from "src/features/transactions/presentation/ui/components/category/category-icon-image";

interface TransactionItemProps {
    readonly transaction: TransactionEntity;
    /** It is missing only while the categories load. */
    readonly category: CategoryEntity | undefined;
    readonly accountName: string;
    readonly onEdit: (transactionId: string) => void;
}

export const TransactionItem = (props: TransactionItemProps): ReactElement => {
    const { transaction, category, accountName, onEdit } = props;
    const isExpense = transaction.type === TRANSACTION_TYPE.EXPENSE;

    const handleItemClick = (): void => onEdit(transaction.id);

    return (
        <li>
            <button
                type="button"
                onClick={handleItemClick}
                className="flex w-full items-center gap-3 rounded-xl border border-border bg-surface p-3 text-left active:brightness-110"
            >
                <span
                    aria-hidden="true"
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full text-lg"
                    style={{ background: `${category?.color ?? CATEGORY_COLOR.GRAY}25` }}
                >
                    <CategoryIconImage icon={category?.icon ?? CATEGORY_ICON.OTHER} />
                </span>
                <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-white">
                        {transaction.description || category?.name}
                    </span>
                    <span className="block text-xs text-foreground-muted">
                        {dateFormatHelper(transaction.date)} · {timeFormatHelper(transaction.date)} ·{" "}
                        <span className="text-foreground-secondary">{accountName}</span>
                    </span>
                </span>
                <span className={`flex-shrink-0 text-sm font-bold ${isExpense ? "text-danger" : "text-success"}`}>
                    {isExpense ? "-" : "+"}
                    {currencyFormatHelper(transaction.amount)}
                </span>
            </button>
        </li>
    );
};
