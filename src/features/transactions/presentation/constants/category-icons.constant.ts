import { CATEGORY_ICON, type CategoryIcon } from "src/features/transactions/core/domain/enums/category-icon.enum";

interface CategoryIconDetails {
    readonly label: string;
    readonly emoji: string;
    /** Image in "public". When there is one, it is shown instead of the emoji. */
    readonly image?: string;
}

export const CATEGORY_ICONS: Record<CategoryIcon, CategoryIconDetails> = {
    [CATEGORY_ICON.FOOD]: { label: "Comida", emoji: "🍔", image: "/icono_comida.svg" },
    [CATEGORY_ICON.TRANSPORT]: { label: "Transporte", emoji: "🚗" },
    [CATEGORY_ICON.LEISURE]: { label: "Ocio", emoji: "🎬", image: "/icono_ocio.svg" },
    [CATEGORY_ICON.HEALTH]: { label: "Salud", emoji: "💊", image: "/icono_salud.svg" },
    [CATEGORY_ICON.SHOPPING]: { label: "Compras", emoji: "🛍️" },
    [CATEGORY_ICON.SERVICES]: { label: "Servicios", emoji: "⚡" },
    [CATEGORY_ICON.EDUCATION]: { label: "Educación", emoji: "📚" },
    [CATEGORY_ICON.HOME]: { label: "Casa", emoji: "🏠", image: "/icono_casa.svg" },
    [CATEGORY_ICON.SAVINGS]: { label: "Ahorro", emoji: "🐷", image: "/icono_ahorro.svg" },
    [CATEGORY_ICON.SUBSCRIPTIONS]: { label: "Suscripciones", emoji: "📺", image: "/icono_suscripciones.svg" },
    [CATEGORY_ICON.PAYMENTS]: { label: "Pagos", emoji: "💸", image: "/icono_gastos.svg" },
    [CATEGORY_ICON.SALARY]: { label: "Sueldo", emoji: "💼" },
    [CATEGORY_ICON.TRAVEL]: { label: "Viajes", emoji: "✈️" },
    [CATEGORY_ICON.PETS]: { label: "Mascotas", emoji: "🐾" },
    [CATEGORY_ICON.GIFTS]: { label: "Regalos", emoji: "🎁" },
    [CATEGORY_ICON.OTHER]: { label: "Otros", emoji: "📦" },
};
