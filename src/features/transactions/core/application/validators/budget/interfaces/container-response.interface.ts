import type { CreateBudgetDto } from "src/features/transactions/core/application/dtos/budget/create-budget.dto";

import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";

export interface BudgetValidatorContainer {
    createBudgetValidator: EntityValidator<CreateBudgetDto>;
}
