import { createBrowserRouter, Navigate } from "react-router-dom";

import { AppLayout } from "src/core/common/presentation/layouts/app.layout";
import { APP_PATHS } from "src/core/common/presentation/routes/routes";

import { AccountsView } from "src/shared/ui/views/accounts.view";
import { DashboardView } from "src/shared/ui/views/dashboard.view";
import { ExpensesView } from "src/shared/ui/views/expenses.view";
import { MoreView } from "src/shared/ui/views/more-views.view";

export const router = createBrowserRouter([
    {
        path: APP_PATHS.HOME,
        element: <AppLayout />,
        children: [
            { index: true, element: <DashboardView /> },
            { path: APP_PATHS.TRANSACTIONS, element: <ExpensesView /> },
            { path: APP_PATHS.ACCOUNTS, element: <AccountsView /> },
            { path: APP_PATHS.MORE, element: <MoreView /> },
            { path: "*", element: <Navigate to={APP_PATHS.HOME} replace /> },
        ],
    },
]);
