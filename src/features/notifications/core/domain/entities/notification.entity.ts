import type { BudgetProgress } from "src/features/transactions/core/domain/types/budget-progress.type";

export interface NotificationEntityProps {
    id: string;
    name: string;
    date: Date;
    progress: BudgetProgress;
}

/** Notice about a budget that is close to its maximum or above it. */
export class NotificationEntity {
    /** Changes with the month, the state and the maximum, so each new situation counts as unread. */
    public readonly id: string;
    public readonly name: string;
    /** Day of the expense that caused it. */
    public readonly date: Date;
    public readonly progress: BudgetProgress;

    public constructor(props: NotificationEntityProps) {
        const { id, name, date, progress } = props;
        this.id = id;
        this.name = name;
        this.date = date;
        this.progress = progress;
    }
}
