import type { NotificationEntity } from "src/features/notifications/core/domain/entities/notification.entity";
import { createBudgetNotifications } from "src/features/notifications/core/domain/helpers/budget-notifications.helper";

import { useGetReadNotifications } from "src/features/notifications/presentation/hooks/use-cases/notifications/get-read-notifications.hook";
import { useGetBudget } from "src/features/transactions/presentation/hooks/use-cases/budget/get-budget.hook";
import { useGetCategories } from "src/features/transactions/presentation/hooks/use-cases/categories/get-categories.hook";
import { useGetTransactions } from "src/features/transactions/presentation/hooks/use-cases/transactions/get-transactions.hook";

export interface UseNotificationsReturn {
    notifications: NotificationEntity[];
    unreadIds: string[];
}

export const useNotifications = (): UseNotificationsReturn => {
    const { data: budget } = useGetBudget();
    const { data: categories = [] } = useGetCategories();
    const { data: transactions = [] } = useGetTransactions();
    const { data: readIds } = useGetReadNotifications();

    const notifications = createBudgetNotifications({ budget: budget?.amount ?? 0, categories, transactions });

    return {
        notifications,
        // Until the saved ids are known, nothing is shown as unread
        unreadIds: readIds ? notifications.map(({ id }) => id).filter((id) => !readIds.includes(id)) : [],
    };
};
