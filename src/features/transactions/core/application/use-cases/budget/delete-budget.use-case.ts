import type { BudgetRepository } from "src/features/transactions/core/domain/repositories/budget.repository";

export class DeleteBudgetUseCase {
    public constructor(private readonly budgetRepository: BudgetRepository) {}

    public async execute(): Promise<void> {
        await this.budgetRepository.deleteBudget();
    }
}
