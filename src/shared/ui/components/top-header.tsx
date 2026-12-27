import type { ReactElement } from "react";
import { Bell, Menu } from "lucide-react";

import { ICON_SIZES, THEME_COLORS } from "src/shared/constants/theme.constant";

interface TopHeaderProps {
    onMenuOpen: () => void;
}

export const TopHeader = (props: TopHeaderProps): ReactElement => {
    const { onMenuOpen: handleOnMenuOpen } = props;

    return (
        <header className="flex items-center justify-between px-5 py-4 relative z-10">
            <button
                onClick={handleOnMenuOpen}
                aria-label="Abrir menú"
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
            >
                <Menu size={ICON_SIZES.extraLarge} color={THEME_COLORS.foregroundSecondary} />
            </button>

            <h1 className="text-lg font-bold tracking-wide text-white">PocketCap</h1>

            <button
                aria-label="Notificaciones"
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
            >
                <Bell size={ICON_SIZES.extraLarge} color={THEME_COLORS.foregroundSecondary} />
            </button>
        </header>
    );
};
