import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { APP_PATHS } from "src/core/common/presentation/routes/routes";

import { LegalDialog } from "src/features/legal/presentation/ui/components/legal/legal-dialog";
import { useNotificationsPanel } from "src/features/notifications/presentation/hooks/logic/notifications/use-notifications-panel.hook";

interface MoreItem {
    readonly icon: string;
    readonly label: string;
    readonly desc: string;
    readonly path?: string;
    /** For the options that open a window instead of a screen. */
    readonly onSelect?: () => void;
}

export function MoreView() {
    const navigate = useNavigate();
    const { handlePanelOpen: handleNotificationsOpen } = useNotificationsPanel();
    const [isLegalOpen, setIsLegalOpen] = useState(false);

    const handleLegalOpen = (): void => setIsLegalOpen(true);
    const handleLegalClose = (): void => setIsLegalOpen(false);

    const items: MoreItem[] = [
        { icon: "🏷️", label: "Categorías", desc: "Crea, ordena y personaliza tus categorías", path: APP_PATHS.CATEGORIES },
        { icon: "🎯", label: "Presupuestos", desc: "Decide cuánto gastar al mes y mira tu avance", path: APP_PATHS.BUDGETS },
        { icon: "📊", label: "Reportes", desc: "Análisis detallado de tus finanzas", path: APP_PATHS.REPORTS },
        {
            icon: "💾",
            label: "Respaldo y Restauración",
            desc: "Guarda tus datos en un archivo o recupéralos",
            path: APP_PATHS.BACKUP,
        },
        { icon: "🔔", label: "Notificaciones", desc: "Avisos sobre tus presupuestos", onSelect: handleNotificationsOpen },
        { icon: "🔒", label: "Seguridad", desc: "Verifica tu identidad al abrir la app", path: APP_PATHS.SECURITY },
        { icon: "⚙️", label: "Configuración", desc: "Elige tu moneda o borra tus datos", path: APP_PATHS.SETTINGS },
        { icon: "❓", label: "Ayuda", desc: "Respuestas a las preguntas frecuentes", path: APP_PATHS.HELP },
        {
            icon: "📄",
            label: "Términos y Privacidad",
            desc: "Condiciones de uso y cómo cuidamos tus datos",
            onSelect: handleLegalOpen,
        },
    ];
    return (
        <div className="p-4 md:p-8 animate-slide-up">
            {isLegalOpen && (
                <LegalDialog onClose={handleLegalClose}>
                    <button
                        type="button"
                        onClick={handleLegalClose}
                        className="mt-4 min-h-12 w-full rounded-xl border border-border-strong text-sm font-semibold text-white"
                    >
                        Cerrar
                    </button>
                </LegalDialog>
            )}
            <div className="max-w-2xl mx-auto space-y-3">
                {items.map((item) => {
                    const handleItemClick = (): void => {
                        item.onSelect?.();

                        if (item.path) {
                            navigate(item.path);
                        }
                    };

                    return (
                        <button
                            key={item.label}
                            type="button"
                            onClick={handleItemClick}
                            className="w-full flex items-center gap-4 p-4 rounded-2xl transition-colors hover:brightness-110 text-left"
                            style={{ background: "#1a5862", border: "1px solid rgba(38,160,155,0.15)" }}
                        >
                            <span
                                className="text-2xl w-10 h-10 flex items-center justify-center rounded-xl flex-shrink-0"
                                style={{ background: "rgba(38,160,155,0.15)" }}
                                aria-hidden="true"
                            >
                                {item.icon}
                            </span>
                            <div>
                                <p className="font-semibold text-white text-sm">{item.label}</p>
                                <p className="text-xs" style={{ color: "#85c9c0" }}>
                                    {item.desc}
                                </p>
                            </div>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
