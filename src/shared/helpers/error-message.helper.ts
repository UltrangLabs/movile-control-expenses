import { ERROR_MESSAGES } from "src/core/errors/domain/constants/error-messages.constant";
import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

/** The only way for an error to reach the screen. Errors that are not ours are replaced by the fallback. */
export const getErrorMessage = (error: unknown, fallback: string = ERROR_MESSAGES.UNEXPECTED): string => {
    if (!(error instanceof CustomError)) {
        return fallback;
    }

    return error.errors[0]?.message || fallback;
};
