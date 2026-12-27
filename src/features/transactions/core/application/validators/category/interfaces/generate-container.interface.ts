import type { CategoryValidatorContainer } from "src/features/transactions/core/application/validators/category/interfaces/container-response.interface";

export abstract class GenerateValidatorCategoryContainer {
    public abstract generateCategoryValidators(): CategoryValidatorContainer;
}
