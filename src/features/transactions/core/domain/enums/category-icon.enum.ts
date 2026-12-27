/** Identifiers saved with the category. How each one looks is decided in the presentation layer. */
export const CATEGORY_ICON = {
    FOOD: "food",
    TRANSPORT: "transport",
    LEISURE: "leisure",
    HEALTH: "health",
    SHOPPING: "shopping",
    SERVICES: "services",
    EDUCATION: "education",
    HOME: "home",
    SAVINGS: "savings",
    SUBSCRIPTIONS: "subscriptions",
    PAYMENTS: "payments",
    SALARY: "salary",
    TRAVEL: "travel",
    PETS: "pets",
    GIFTS: "gifts",
    OTHER: "other",
} as const;

export type CategoryIcon = (typeof CATEGORY_ICON)[keyof typeof CATEGORY_ICON];
