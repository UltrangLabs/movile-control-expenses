import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";

export interface ValidatorsStrategy {
    createValidator<TExpectedData>(schema: unknown): EntityValidator<TExpectedData>;
}

export type ValidatorCreator = ValidatorsStrategy["createValidator"];
