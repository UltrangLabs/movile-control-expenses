import { FormPanel } from "src/shared/ui/components/form-panel";

import { useGetAccounts } from "src/features/accounts/presentation/hooks/use-cases/accounts/get-accounts.hook";
import { useTransactionPanel } from "src/features/transactions/presentation/hooks/logic/transaction/use-transaction-panel.hook";
import { NewTransactionView } from "src/features/transactions/presentation/ui/views/transaction/new-transaction.view";

export function TransactionPanel() {
    const { data: accounts = [] } = useGetAccounts();
    const { isPanelOpen, handlePanelClose } = useTransactionPanel();

    if (!isPanelOpen) {
        return null;
    }

    return (
        <FormPanel label="Nueva transacción" onClose={handlePanelClose}>
            <NewTransactionView accounts={accounts} onClose={handlePanelClose} />
        </FormPanel>
    );
}
