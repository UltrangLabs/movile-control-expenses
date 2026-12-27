import type { LucideIcon } from "lucide-react";
import { Home, MoreHorizontal, TrendingDown, Wallet } from "lucide-react";

export const APP_PATHS = {
    HOME: "/",
    TRANSACTIONS: "/transactions",
    ACCOUNTS: "/accounts",
    MORE: "/more",
} as const;

export interface AppRoute {
    readonly id: string;
    readonly path: string;
    readonly label: string;
    readonly title: string;
    readonly icon: LucideIcon;
}

export const APP_ROUTES: AppRoute[] = [
    { id: "home", path: APP_PATHS.HOME, label: "Inicio", title: "Inicio", icon: Home },
    { id: "transactions", path: APP_PATHS.TRANSACTIONS, label: "Gastos", title: "Transacciones", icon: TrendingDown },
    { id: "accounts", path: APP_PATHS.ACCOUNTS, label: "Cuentas", title: "Cuentas", icon: Wallet },
    { id: "more", path: APP_PATHS.MORE, label: "Más", title: "Más", icon: MoreHorizontal },
];
