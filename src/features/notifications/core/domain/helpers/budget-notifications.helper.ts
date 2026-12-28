import { checkIsCurrentMonth } from "src/core/adapters/calculations/domain/helpers/current-month.helper";
import { sumAmounts } from "src/core/adapters/calculations/domain/helpers/money.helper";

import { NotificationEntity } from "src/features/notifications/core/domain/entities/notification.entity";
import type { CategoryEntity } from "src/features/transactions/core/domain/entities/category.entity";
import type { TransactionEntity } from "src/features/transactions/core/domain/entities/transaction.entity";
import { BUDGET_STATUS } from "src/features/transactions/core/domain/enums/budget-status.enum";
import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";
import { calculateBudgetProgress } from "src/features/transactions/core/domain/helpers/budget-progress.helper";

const GENERAL_BUDGET = { id: "budget", name: "Presupuesto Mensual" };

interface BudgetData {
    /** Zero when there is no general budget. */
    readonly budget: number;
    readonly categories: CategoryEntity[];
    readonly transactions: TransactionEntity[];
}

interface CheckedBudget {
    readonly id: string;
    readonly name: string;
    readonly maximum: number;
    /** From the oldest to the newest. */
    readonly expenses: TransactionEntity[];
}

const createNotification = ({ id, name, maximum, expenses }: CheckedBudget): NotificationEntity[] => {
    const progress = calculateBudgetProgress(sumAmounts(expenses.map(({ amount }) => amount)), maximum);

    if (progress.status === BUDGET_STATUS.NORMAL) {
        return [];
    }

    let spent = 0;
    const cause = expenses.find(({ amount }) => {
        spent = sumAmounts([spent, amount]);

        return calculateBudgetProgress(spent, maximum).status === progress.status;
    });

    if (!cause) {
        return [];
    }

    const month = `${cause.date.getFullYear()}-${cause.date.getMonth() + 1}`;

    return [new NotificationEntity({ id: [month, id, progress.status, maximum].join(":"), name, date: cause.date, progress })];
};

/** Notices of this month, the most recent first. They come from the data, so they are never outdated. */
export const createBudgetNotifications = ({ budget, categories, transactions }: BudgetData): NotificationEntity[] => {
    const expenses = transactions
        .filter(({ type, date }) => type === TRANSACTION_TYPE.EXPENSE && checkIsCurrentMonth(date))
        .toSorted((first, second) => first.date.getTime() - second.date.getTime());

    const budgets = [
        { ...GENERAL_BUDGET, maximum: budget, expenses },
        ...categories.map(({ id, name, monthlyLimit }) => {
            return { id, name, maximum: monthlyLimit ?? 0, expenses: expenses.filter(({ categoryId }) => categoryId === id) };
        }),
    ];

    return budgets
        .filter(({ maximum }) => maximum > 0)
        .flatMap(createNotification)
        .toSorted((first, second) => second.date.getTime() - first.date.getTime());
};
