import { describe, expect, it } from "vitest";
import z from "zod";

import { ERROR_MESSAGES } from "src/core/errors/domain/constants/error-messages.constant";
import { CustomError } from "src/core/errors/domain/entities/custom-error.error";

import { ZodValidatorAdapter } from "src/core/adapters/validators/infrastructure/adapters/zod/zod-validator.adapter";
import { runExclusiveWrite } from "src/core/common/infrastructure/helpers/exclusive-write.helper";

import { getErrorMessage } from "src/shared/helpers/error-message.helper";

const getValidationMessage = (rawData: unknown): string => {
    const schema = z.object({ name: z.string({ message: "Escribe un nombre" }), age: z.number() });

    try {
        new ZodValidatorAdapter(schema).validate(rawData);

        return "";
    } catch (error) {
        return getErrorMessage(error);
    }
};

describe("errors that reach the user", () => {
    it.each([
        new TypeError("Cannot read properties of undefined (reading 'id')"),
        new DOMException("The quota has been exceeded.", "QuotaExceededError"),
        { code: "OS-PLUG-FILE-0013", message: "Native plugin failed" },
        "SQLITE_ERROR",
        null,
    ])("never show a technical error", (error) => {
        expect(getErrorMessage(error)).toBe(ERROR_MESSAGES.UNEXPECTED);
        expect(getErrorMessage(error, ERROR_MESSAGES.LOAD)).toBe(ERROR_MESSAGES.LOAD);
    });

    it("show the message of our own errors", () => {
        const error = CustomError.notFound({ message: "La cuenta ya no existe", path: "id" });

        expect(getErrorMessage(error)).toBe("La cuenta ya no existe");
    });

    it("never show the messages that the validation library writes", () => {
        expect(getValidationMessage(null)).toBe(ERROR_MESSAGES.INVALID_FORM);
        expect(getValidationMessage({ name: "Ana", age: "x" })).toBe(ERROR_MESSAGES.INVALID_FORM);
        expect(getValidationMessage({ age: 1 })).toBe("Escribe un nombre");
    });

    it("explain what to do when saving fails, and keep our own errors", async () => {
        const failWith = (error: unknown): Promise<never> => runExclusiveWrite(() => Promise.reject(error));
        const ownError = CustomError.conflict({ message: "Ya existe", path: "name" });

        await expect(failWith(new Error("disk full"))).rejects.toThrow(ERROR_MESSAGES.SAVE);
        await expect(failWith(ownError)).rejects.toBe(ownError);
    });
});
