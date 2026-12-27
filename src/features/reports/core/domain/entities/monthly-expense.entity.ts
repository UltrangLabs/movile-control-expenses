interface MonthlyExpenseEntityProps {
    month: number;
    total: number;
}

export class MonthlyExpenseEntity {
    /** From 0 (January) to 11, as in Date. */
    public readonly month: number;
    public readonly total: number;

    public constructor(props: MonthlyExpenseEntityProps) {
        const { month, total } = props;

        this.month = month;
        this.total = total;
    }
}
