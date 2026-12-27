import type { AccountValidatorContainer } from "src/features/accounts/core/application/validators/account/interfaces/container-response.interface";

export abstract class GenerateValidatorAccountContainer {
    public abstract generateAccountValidators(): AccountValidatorContainer;
}
