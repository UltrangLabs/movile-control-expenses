import type { ZodSchema } from "zod";

import type { EntityValidator } from "src/core/adapters/validators/domain/interfaces/entity-validator.interface";
import { ERROR_MESSAGES } from "src/core/errors/domain/constants/error-messages.constant";
import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

export class ZodValidatorAdapter<TExpectedEntity> implements EntityValidator<TExpectedEntity> {
    private readonly schema: ZodSchema<TExpectedEntity>;

    public constructor(schema: ZodSchema<TExpectedEntity>) {
        this.schema = schema;
    }

    public validate(rawData: unknown): TExpectedEntity {
        const validationResult = this.schema.safeParse(rawData, {
            // For the rules without their own message, because the library writes technical ones
            error: () => ERROR_MESSAGES.INVALID_FORM,
        });

        if (!validationResult.success) {
            const messages = new Set(validationResult.error.issues.map(({ message }) => message));

            throw CustomError.badRequest({
                payload: [
                    {
                        message: [...messages].join(". "),
                        path: "",
                    },
                ],
                path: "Validations",
            });
        }

        return validationResult.data;
    }
}
