import type { ReactElement } from "react";

import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";

import { useGetAccounts } from "src/features/accounts/presentation/hooks/use-cases/accounts/get-accounts.hook";
import { useTransactionPanel } from "src/features/transactions/presentation/hooks/logic/transaction/use-transaction-panel.hook";
import { useGetCategories } from "src/features/transactions/presentation/hooks/use-cases/categories/get-categories.hook";
import { TransactionItem } from "src/features/transactions/presentation/ui/components/transaction/transaction-item";

const FALLBACK_CATEGORY = { icon: "📦", color: "#6b7280" };

interface TransactionListProps {
    readonly transactions: TransactionEntity[];
}

export const TransactionList = ({ transactions }: TransactionListProps): ReactElement => {
    const { data: accounts = [] } = useGetAccounts();
    const { data: categories = [] } = useGetCategories();
    const { handleEditOpen } = useTransactionPanel();

    return (
        <ul className="space-y-2">
            {transactions.map((transaction) => {
                const category = categories.find(({ id }) => id === transaction.categoryId) ?? FALLBACK_CATEGORY;
                const account = accounts.find(({ id }) => id === transaction.accountId);

                return (
                    <TransactionItem
                        key={transaction.id}
                        transaction={transaction}
                        categoryIcon={category.icon}
                        categoryColor={category.color}
                        accountName={account?.name ?? "—"}
                        onEdit={handleEditOpen}
                    />
                );
            })}
        </ul>
    );
};
