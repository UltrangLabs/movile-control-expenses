import { beforeEach, describe, expect, it, vi } from "vitest";

import { createBudgetNotifications } from "src/features/notifications/core/domain/helpers/budget-notifications.helper";
import { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import type { TransactionType } from "src/features/transactions/core/domain/enums/transaction.enum";

const storage = vi.hoisted(() => new Map<string, string>());

vi.mock("@capacitor/preferences", () => ({
    Preferences: {
        get: async ({ key }: { key: string }): Promise<{ value: string | null }> => ({ value: storage.get(key) ?? null }),
        set: async ({ key, value }: { key: string; value: string }): Promise<void> => {
            storage.set(key, value);
        },
    },
}));

const { ExecuteGetReadNotificationsUseCase, ExecuteMarkNotificationsReadUseCase } =
    await import("src/features/notifications/core/di/notification.dependency");

const createCategory = (id: string, monthlyLimit: number | null): CategoryEntity => {
    return new CategoryEntity({ id, name: id, icon: "food", color: "#f97316", monthlyLimit });
};

const createTransaction = (
    day: number,
    amount: number,
    categoryId = "food",
    type: TransactionType = "expense",
): TransactionEntity => {
    const date = new Date(2026, 4, day);

    return new TransactionEntity({ id: crypto.randomUUID(), type, amount, categoryId, description: "", accountId: "a", date });
};

describe("budget notifications", () => {
    beforeEach(() => {
        storage.clear();
        vi.useFakeTimers({ now: new Date(2026, 4, 20), toFake: ["Date"] });

        return (): void => {
            vi.useRealTimers();
        };
    });

    it("shows the current state with the day of the expense that caused it", () => {
        const transactions = [createTransaction(12, 22), createTransaction(3, 50), createTransaction(15, 1)];
        const [notification, ...others] = createBudgetNotifications({
            budget: 0,
            categories: [createCategory("food", 60)],
            transactions,
        });

        expect(others).toEqual([]);
        expect(notification.date.getDate()).toBe(12);
        expect(notification.progress).toMatchObject({ status: "exceeded", excess: 13 });
    });

    it("puts the most recent first and includes the general budget", () => {
        const notifications = createBudgetNotifications({
            budget: 100,
            categories: [createCategory("food", 50), createCategory("fun", 40), createCategory("free", null)],
            transactions: [createTransaction(2, 45), createTransaction(9, 40, "fun")],
        });

        expect(notifications.map(({ name }) => name)).toEqual(["Presupuesto Mensual", "fun", "food"]);
    });

    it("ignores incomes, other months and budgets below 80%", () => {
        const notifications = createBudgetNotifications({
            budget: 100,
            categories: [createCategory("food", 50)],
            transactions: [createTransaction(-5, 500), createTransaction(4, 500, "food", "income"), createTransaction(5, 39.99)],
        });

        expect(notifications).toEqual([]);
    });

    it("counts as new again when the state or the maximum changes", () => {
        const getId = (maximum: number, amount: number): string => {
            const categories = [createCategory("food", maximum)];

            return createBudgetNotifications({ budget: 0, categories, transactions: [createTransaction(5, amount)] })[0].id;
        };

        expect(getId(50, 45)).toBe(getId(50, 46));
        expect(new Set([getId(50, 45), getId(50, 51), getId(40, 45)]).size).toBe(3);
    });

    it("remembers the ones already read, and damaged data does not break the app", async () => {
        expect(await ExecuteGetReadNotificationsUseCase()).toEqual([]);

        await ExecuteMarkNotificationsReadUseCase(["a", "b"]);
        await ExecuteMarkNotificationsReadUseCase(["b"]);
        expect(await ExecuteGetReadNotificationsUseCase()).toEqual(["b"]);

        storage.set("readNotifications", "{dañado");
        expect(await ExecuteGetReadNotificationsUseCase()).toEqual([]);
    });
});
