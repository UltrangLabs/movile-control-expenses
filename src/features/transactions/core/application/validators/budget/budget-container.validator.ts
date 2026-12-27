import type { CreateBudgetDto } from "src/features/transactions/core/application/dtos/budget/create-budget.dto";
import type { BudgetValidatorContainer } from "src/features/transactions/core/application/validators/budget/interfaces/container-response.interface";
import type { GenerateValidatorBudgetContainer } from "src/features/transactions/core/application/validators/budget/interfaces/generate-container.interface";
import { CreateBudgeValidatetSchema } from "src/features/transactions/core/application/validators/budget/schemas/create-budget.schema";

import type { ValidatorCreator } from "src/core/adapters/validators/domain/interfaces/strategies/validators-strategy.interface";

export class BudgetZodValidatorContainer implements GenerateValidatorBudgetContainer {
    public constructor(private readonly validatorCreator: ValidatorCreator) {}

    public generateBudgetValidators(): BudgetValidatorContainer {
        const createBudgetValidator = this.validatorCreator<CreateBudgetDto>(CreateBudgeValidatetSchema);

        return {
            createBudgetValidator,
        };
    }
}
