import type { CategoryIcon } from "src/features/transactions/core/domain/enums/category-icon.enum";

interface CategoryEntityProps {
    id: string;
    name: string;
    icon: CategoryIcon;
    color: string;
    monthlyLimit?: number | null;
}

export class CategoryEntity {
    public readonly id: string;
    public readonly name: string;
    public readonly icon: CategoryIcon;
    public readonly color: string;
    /** Most money to spend each month in this category, or null without a maximum. */
    public readonly monthlyLimit: number | null;

    public constructor(props: CategoryEntityProps) {
        const { id, name, icon, color, monthlyLimit = null } = props;

        this.id = id;
        this.name = name;
        this.icon = icon;
        this.color = color;
        this.monthlyLimit = monthlyLimit;
    }
}
