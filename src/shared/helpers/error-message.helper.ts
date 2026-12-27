import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

const DEFAULT_ERROR_MESSAGE = "Ocurrió un error inesperado";

export const getErrorMessage = (error: unknown): string => {
    if (!(error instanceof CustomError)) {
        return DEFAULT_ERROR_MESSAGE;
    }

    return error.errors[0]?.message ?? DEFAULT_ERROR_MESSAGE;
};
