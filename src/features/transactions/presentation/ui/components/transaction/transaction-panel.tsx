import { FormPanel } from "src/shared/ui/components/form-panel";

import { useAccountBalances } from "src/features/accounts/presentation/hooks/logic/accounts/use-account-balances.hook";
import { useTransactionPanel } from "src/features/transactions/presentation/hooks/logic/transaction/use-transaction-panel.hook";
import { useGetTransactions } from "src/features/transactions/presentation/hooks/use-cases/transactions/get-transactions.hook";
import { NewTransactionView } from "src/features/transactions/presentation/ui/views/transaction/new-transaction.view";

export function TransactionPanel() {
    const { accounts } = useAccountBalances();
    const { data: transactions = [] } = useGetTransactions();
    const { isCreating, editingId, handlePanelClose } = useTransactionPanel();

    const editingTransaction = transactions.find((transaction) => transaction.id === editingId);

    if (!isCreating && !editingTransaction) {
        return null;
    }

    return (
        <FormPanel label={editingTransaction ? "Editar transacción" : "Nueva transacción"} onClose={handlePanelClose}>
            <NewTransactionView accounts={accounts} transaction={editingTransaction} onClose={handlePanelClose} />
        </FormPanel>
    );
}
