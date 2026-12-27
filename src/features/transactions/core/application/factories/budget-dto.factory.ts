import {
    type CreateBudgetDto,
    CreateBudgetDtoImpl,
} from "src/features/transactions/core/application/dtos/budget/create-budget.dto";
import type { BudgetDtoFactory } from "src/features/transactions/core/application/factories/interfaces/budget-dto-factory.interface";

import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";

export class BudgetDtoFactoryImpl implements BudgetDtoFactory {
    public constructor(private readonly createValidator: EntityValidator<CreateBudgetDto>) {}

    public createCreateBudgetDto(rawData: unknown): CreateBudgetDto {
        return CreateBudgetDtoImpl.create(rawData, this.createValidator);
    }
}
