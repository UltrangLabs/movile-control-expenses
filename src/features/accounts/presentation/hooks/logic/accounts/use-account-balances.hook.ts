import { calculateAccountBalance, calculateTotalNet } from "src/core/adapters/calculations/di/calculations.dependencies";

import type { AccountWithBalance } from "src/features/accounts/core/domain/interfaces/account-with-balance.interface";

import { useGetAccounts } from "src/features/accounts/presentation/hooks/use-cases/accounts/get-accounts.hook";
import { useGetTransactions } from "src/features/transactions/presentation/hooks/use-cases/transactions/get-transactions.hook";

export interface UseAccountBalancesReturn {
    accounts: AccountWithBalance[];
    totalNet: number;
}

export const useAccountBalances = (): UseAccountBalancesReturn => {
    const { data: accounts = [] } = useGetAccounts();
    const { data: transactions = [] } = useGetTransactions();

    return {
        accounts: accounts.map((account) => ({ ...account, balance: calculateAccountBalance(account, transactions) })),
        totalNet: calculateTotalNet(accounts, transactions),
    };
};
