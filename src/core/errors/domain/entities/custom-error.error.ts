import { ERROR_MESSAGES } from "src/core/errors/domain/constants/error-messages.constant";
import { ErrorCodes } from "src/core/errors/domain/enums/error-enums.error";
import type { FormattedErrorResponse } from "src/core/errors/domain/interfaces/format-error-response.interface";

interface PropsBadRequest {
    payload: Array<FormattedErrorResponse>;
    path: string;
}

interface Props {
    /** Shown to the user: say what happened and what to do, without technical details. */
    message: string;
    path: string;
}

export class CustomError extends Error {
    public readonly statusCode: number;
    public readonly errors: Array<FormattedErrorResponse>;

    private constructor(statusCode: number, errors: Array<FormattedErrorResponse>) {
        const defaultMessage = errors[0]?.message ?? ERROR_MESSAGES.UNEXPECTED;

        super(defaultMessage);

        this.statusCode = statusCode;
        this.errors = errors;

        Object.setPrototypeOf(this, new.target.prototype);
    }

    public static badRequest(props: PropsBadRequest): CustomError {
        return new CustomError(ErrorCodes.BAD_REQUEST, props.payload);
    }

    public static unauthorized({ message, path }: Props): CustomError {
        return new CustomError(ErrorCodes.UNAUTHORIZED, [{ message, path }]);
    }

    public static forbidden({ message, path }: Props): CustomError {
        return new CustomError(ErrorCodes.FORBIDDEN, [{ message, path }]);
    }

    public static notFound({ message, path }: Props): CustomError {
        return new CustomError(ErrorCodes.NOT_FOUND, [{ message, path }]);
    }

    public static conflict({ message, path }: Props): CustomError {
        return new CustomError(ErrorCodes.CONFLICT, [{ message, path }]);
    }

    public static internalServer({ message, path }: Props): CustomError {
        return new CustomError(ErrorCodes.INTERNAL_SERVER, [{ message, path }]);
    }

    public static serviceUnavailable({ message, path }: Props): CustomError {
        return new CustomError(ErrorCodes.SERVICE_UNAVAILABLE, [{ message, path }]);
    }
}
