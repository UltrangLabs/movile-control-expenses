export const ACCOUNT_ICON = {
    CASH: "💵",
    BANK: "🏦",
    CARD: "💳",
    SAVINGS: "🐷",
    MONEY_BAG: "💰",
    PHONE: "📱",
    HOME: "🏠",
    TRAVEL: "✈️",
} as const;

export type AccountIcon = (typeof ACCOUNT_ICON)[keyof typeof ACCOUNT_ICON];
