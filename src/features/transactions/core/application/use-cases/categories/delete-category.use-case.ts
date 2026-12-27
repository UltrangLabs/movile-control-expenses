import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import type { CategoriesRepository } from "src/features/transactions/core/domain/repositories/categories.repository";
import type { TransactionRepository } from "src/features/transactions/core/domain/repositories/transaction.repository";

export class DeleteCategoryUseCase {
    public constructor(
        private readonly categoriesRepository: CategoriesRepository,
        private readonly transactionRepository: TransactionRepository,
    ) {}

    /** The replacement is only required when the category has transactions. */
    public async execute(id: string, replacementId?: string): Promise<void> {
        const categories = await this.categoriesRepository.getCategories();
        const remainingCategories = categories.filter((category) => category.id !== id);

        if (remainingCategories.length === 0) {
            throw CustomError.conflict({ message: "Debe quedar al menos una categoría", path: "id" });
        }

        const transactions = await this.transactionRepository.getTransactions();
        const isInUse = transactions.some((transaction) => transaction.categoryId === id);

        if (isInUse) {
            const replacement = remainingCategories.find((category) => category.id === replacementId);

            if (!replacement) {
                throw CustomError.conflict({
                    message: "Elige a qué categoría pasan sus transacciones",
                    path: "replacementId",
                });
            }

            // Moving first means that, if deleting fails, no transaction is left without a category
            await this.transactionRepository.replaceCategory(id, replacement.id);
        }

        await this.categoriesRepository.deleteCategory(id);
    }
}
