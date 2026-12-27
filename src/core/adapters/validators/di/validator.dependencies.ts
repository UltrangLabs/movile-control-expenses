import type { ValidatorCreator } from "src/core/adapters/validators/domain/interfaces/strategies/validators-strategy.interface";

import { ValidatorsGeneratorSingleton } from "src/core/adapters/validators/infrastructure/generator/validators.generator";

const adapterValidatorGenerator = ValidatorsGeneratorSingleton.getInstance();

export const createValidator: ValidatorCreator = adapterValidatorGenerator.createValidator.bind(adapterValidatorGenerator);
