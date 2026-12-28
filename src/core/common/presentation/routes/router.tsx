import { createBrowserRouter, Navigate } from "react-router-dom";

import { RootLayout } from "src/core/common/presentation/layouts/root.layout";
import { APP_PATHS } from "src/core/common/presentation/routes/routes";

import { DashboardView } from "src/shared/ui/views/dashboard.view";
import { ErrorView } from "src/shared/ui/views/error.view";
import { MoreView } from "src/shared/ui/views/more-views.view";

import { AccountsView } from "src/features/accounts/presentation/ui/views/accounts.view";
import { BackupView } from "src/features/backup/presentation/ui/views/backup.view";
import { HelpView } from "src/features/help/presentation/ui/views/help.view";
import { ReportsView } from "src/features/reports/presentation/ui/views/reports.view";
import { SecurityView } from "src/features/security/presentation/ui/views/security.view";
import { SettingsView } from "src/features/settings/presentation/ui/views/settings.view";
import { BudgetsView } from "src/features/transactions/presentation/ui/views/budget/budgets.view";
import { CategoriesView } from "src/features/transactions/presentation/ui/views/category/categories.view";
import { ExpensesView } from "src/features/transactions/presentation/ui/views/transaction/expenses.view";

export const router = createBrowserRouter([
    {
        path: APP_PATHS.HOME,
        element: <RootLayout />,
        errorElement: <ErrorView />,
        children: [
            { index: true, element: <DashboardView /> },
            { path: APP_PATHS.TRANSACTIONS, element: <ExpensesView /> },
            { path: APP_PATHS.ACCOUNTS, element: <AccountsView /> },
            { path: APP_PATHS.MORE, element: <MoreView /> },
            { path: APP_PATHS.CATEGORIES, element: <CategoriesView /> },
            { path: APP_PATHS.BUDGETS, element: <BudgetsView /> },
            { path: APP_PATHS.REPORTS, element: <ReportsView /> },
            { path: APP_PATHS.BACKUP, element: <BackupView /> },
            { path: APP_PATHS.SECURITY, element: <SecurityView /> },
            { path: APP_PATHS.SETTINGS, element: <SettingsView /> },
            { path: APP_PATHS.HELP, element: <HelpView /> },
            { path: "*", element: <Navigate to={APP_PATHS.HOME} replace /> },
        ],
    },
]);
