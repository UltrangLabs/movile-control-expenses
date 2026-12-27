export const CATEGORY_COLOR = {
    ORANGE: "#f97316",
    BLUE: "#3b82f6",
    PURPLE: "#a855f7",
    PINK: "#ec4899",
    YELLOW: "#eab308",
    TEAL: "#14b8a6",
    INDIGO: "#6366f1",
    RED: "#ef4444",
    GREEN: "#22c55e",
    GRAY: "#6b7280",
} as const;

export type CategoryColor = (typeof CATEGORY_COLOR)[keyof typeof CATEGORY_COLOR];
