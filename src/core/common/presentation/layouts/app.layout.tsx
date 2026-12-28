import type { ReactElement } from "react";
import { useState } from "react";
import { Outlet, useLocation } from "react-router-dom";

import { monthFormatHelper } from "src/core/adapters/format/di/format.dependencies";
import { getPageTitle } from "src/core/common/presentation/routes/routes";

import { AccountsSidebar } from "src/shared/ui/components/accounts-sidebar";
import { BottomNav } from "src/shared/ui/components/bottom-nav";
import { NotificationToast } from "src/shared/ui/components/notification-toast";
import { SideNav } from "src/shared/ui/components/side-nav";
import { TopHeader } from "src/shared/ui/components/top-header";

import { useAccountPanel } from "src/features/accounts/presentation/hooks/logic/accounts/use-account-panel.hook";
import { useGetAccounts } from "src/features/accounts/presentation/hooks/use-cases/accounts/get-accounts.hook";
import { useCheckTermsAccepted } from "src/features/legal/presentation/hooks/use-cases/terms/check-terms-accepted.hook";
import { TermsGate } from "src/features/legal/presentation/ui/components/legal/terms-gate";
import { NotificationsDialog } from "src/features/notifications/presentation/ui/components/notifications/notifications-dialog";
import { useGetCurrency } from "src/features/settings/presentation/hooks/use-cases/currency/get-currency.hook";
import { CurrencyGate } from "src/features/settings/presentation/ui/components/settings/currency-gate";
import { useGetBudget } from "src/features/transactions/presentation/hooks/use-cases/budget/get-budget.hook";
import { useGetTransactions } from "src/features/transactions/presentation/hooks/use-cases/transactions/get-transactions.hook";

export const AppLayout = (): ReactElement => {
    const { pathname } = useLocation();
    const { handleCreateOpen } = useAccountPanel();
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // The views read these same queries from the cache, so they only mount once the data is ready
    const { isLoading: isLoadingAccounts } = useGetAccounts();
    const { isLoading: isLoadingTransactions } = useGetTransactions();
    const { isLoading: isLoadingBudget } = useGetBudget();

    const { data: isTermsAccepted, isLoading: isLoadingTerms } = useCheckTermsAccepted();
    const { data: currency, isLoading: isLoadingCurrency } = useGetCurrency();

    const pageTitle = getPageTitle(pathname);

    const handleOnSidebarClose = (): void => setIsSidebarOpen(false);
    const handleOnAddAccount = (): void => {
        setIsSidebarOpen(false);
        handleCreateOpen();
    };
    const handleOnMenuOpen = (): void => setIsSidebarOpen(true);

    if (isLoadingAccounts || isLoadingTransactions || isLoadingBudget || isLoadingTerms || isLoadingCurrency) {
        return (
            <div className="flex h-screen items-center justify-center bg-background">
                <span className="text-white font-semibold">Cargando...</span>
            </div>
        );
    }

    return (
        // The key renders every amount again when the currency changes
        <div key={currency} className="flex h-screen overflow-hidden bg-background">
            <NotificationToast />
            <NotificationsDialog />
            {!isTermsAccepted && <TermsGate />}
            {isTermsAccepted && currency === null && <CurrencyGate />}

            {/* ── Persistent left sidebar on md+ ── */}
            <SideNav />

            {/* ── Sliding accounts drawer (mobile) ── */}
            <div className="md:hidden">
                <AccountsSidebar isOpen={isSidebarOpen} onClose={handleOnSidebarClose} onAddAccount={handleOnAddAccount} />
            </div>

            {/* ── Main content area ── */}
            <div className="flex flex-col flex-1 min-w-0 overflow-hidden">
                {/* Top bar — visible on mobile only */}
                <div className="md:hidden">
                    <TopHeader onMenuOpen={handleOnMenuOpen} />
                </div>

                {/* Desktop top bar */}
                <header
                    className="hidden md:flex items-center justify-between px-8 py-4 border-b flex-shrink-0"
                    style={{ borderColor: "rgba(38,160,155,0.15)" }}
                >
                    <h1 className="text-xl font-bold text-white">{pageTitle}</h1>
                    <div className="flex items-center gap-3">
                        <span className="text-sm" style={{ color: "#85c9c0" }}>
                            {monthFormatHelper(new Date())}
                        </span>
                    </div>
                </header>

                {/* Scrollable page content */}
                <main id="main-content" className="flex-1 overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
                    <Outlet />
                </main>

                {/* Mobile bottom nav */}
                <BottomNav />
            </div>
        </div>
    );
};
