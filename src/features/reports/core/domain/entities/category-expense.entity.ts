interface CategoryExpenseEntityProps {
    categoryId: string;
    total: number;
}

export class CategoryExpenseEntity {
    public readonly categoryId: string;
    public readonly total: number;

    public constructor(props: CategoryExpenseEntityProps) {
        const { categoryId, total } = props;

        this.categoryId = categoryId;
        this.total = total;
    }
}
