import { ERROR_MESSAGES } from "src/core/errors/domain/constants/error-messages.constant";
import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

let lastWrite: Promise<unknown> = Promise.resolve();

/**
 * Runs the writes one by one. Each one reads a list, changes it and saves it whole, so two at the
 * same time would lose the changes of the first. Do not call it inside another exclusive write:
 * it would wait for itself. If the storage fails, the error says what the user can do.
 */
export const runExclusiveWrite = <T>(write: () => Promise<T>): Promise<T> => {
    const safeWrite = async (): Promise<T> => {
        try {
            return await write();
        } catch (error) {
            throw error instanceof CustomError
                ? error
                : CustomError.internalServer({ message: ERROR_MESSAGES.SAVE, path: "storage" });
        }
    };

    // A write that fails must not stop the next ones
    const currentWrite = lastWrite.then(safeWrite, safeWrite);

    lastWrite = currentWrite;

    return currentWrite;
};
