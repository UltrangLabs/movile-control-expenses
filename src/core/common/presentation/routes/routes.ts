import { matchPath } from "react-router-dom";
import type { LucideIcon } from "lucide-react";
import { Home, MoreHorizontal, TrendingDown, Wallet } from "lucide-react";

export const APP_PATHS = {
    HOME: "/",
    TRANSACTIONS: "/transactions",
    ACCOUNTS: "/accounts",
    MORE: "/more",
    CATEGORIES: "/more/categories",
    BUDGETS: "/more/budgets",
    REPORTS: "/more/reports",
    BACKUP: "/more/backup",
    SECURITY: "/more/security",
    SETTINGS: "/more/settings",
    HELP: "/more/help",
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

/** Pages without their own button in the navigation bars. */
const SUB_PAGES = [
    { path: APP_PATHS.CATEGORIES, title: "Categorías" },
    { path: APP_PATHS.BUDGETS, title: "Presupuestos" },
    { path: APP_PATHS.REPORTS, title: "Reportes" },
    { path: APP_PATHS.BACKUP, title: "Respaldo y Restauración" },
    { path: APP_PATHS.SECURITY, title: "Seguridad" },
    { path: APP_PATHS.SETTINGS, title: "Configuración" },
    { path: APP_PATHS.HELP, title: "Ayuda" },
];

export const getPageTitle = (pathname: string): string => {
    return [...APP_ROUTES, ...SUB_PAGES].find(({ path }) => matchPath(path, pathname))?.title ?? "";
};

/** Page that opens when going back, or null from the home page. */
export const getParentPath = (pathname: string): string | null => {
    if (pathname === APP_PATHS.HOME) {
        return null;
    }

    return SUB_PAGES.some(({ path }) => matchPath(path, pathname)) ? APP_PATHS.MORE : APP_PATHS.HOME;
};

/** A sub page also marks its parent as active. */
export const checkIsActiveRoute = (routePath: string, pathname: string): boolean => {
    return matchPath({ path: routePath, end: routePath === APP_PATHS.HOME }, pathname) !== null;
};
