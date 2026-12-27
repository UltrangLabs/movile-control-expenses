import { describe, expect, it } from "vitest";

import { calculateAccountBalance, calculateTotalNet } from "src/core/adapters/calculations/di/calculations.dependencies";

import { AccountEntity } from "src/features/accounts/core/domain/entities/account.entity";
import { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import type { TransactionType } from "src/features/transactions/core/domain/enums/transaction.enum";

const createAccount = (id: string, initialBalance: number): AccountEntity => {
    return new AccountEntity({ id, name: id, type: "cash", icon: "💵", initialBalance });
};

const createTransaction = (accountId: string, type: TransactionType, amount: number): TransactionEntity => {
    return new TransactionEntity({
        id: crypto.randomUUID(),
        type,
        amount,
        categoryId: "category",
        categoryName: "Ocio",
        description: "Ocio",
        accountId,
        date: new Date(2020, 0, 1),
    });
};

describe("account balances", () => {
    it("adds income and subtracts expenses of any month to the initial balance", () => {
        const transactions = [createTransaction("cash", "income", 50), createTransaction("cash", "expense", 30)];

        expect(calculateAccountBalance(createAccount("cash", 100), transactions)).toBe(120);
        expect(calculateAccountBalance(createAccount("card", -10), transactions)).toBe(-10);
    });

    it("adds the current balance of every account", () => {
        const accounts = [createAccount("cash", 100), createAccount("card", -40)];
        const transactions = [createTransaction("cash", "income", 5), createTransaction("card", "expense", 10)];

        expect(calculateTotalNet(accounts, transactions)).toBe(55);
    });

    it("does not accumulate decimal errors nor return negative zero", () => {
        const transactions = [createTransaction("cash", "expense", 0.1), createTransaction("cash", "expense", 0.2)];

        expect(calculateAccountBalance(createAccount("cash", 0.3), transactions)).toBe(0);
    });
});
