import z from "zod";

import { checkIsWholeCents } from "src/core/adapters/calculations/domain/helpers/money.helper";

import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";

const MAX_DESCRIPTION_CHARACTERS = 200;
const SAFE_TEXT_REGEX = /^[a-zA-Z0-9\s\-_.,!¡?¿@ñÑáéíóúÁÉÍÓÚ]*$/;

export const CreateTransactionValidateSchema = z.object({
    type: z.enum(TRANSACTION_TYPE, { message: "El tipo no es válido" }),
    amount: z
        .number({ message: "El monto no es válido" })
        .positive("El monto debe ser mayor que cero")
        .refine(checkIsWholeCents, "Usa como máximo 2 decimales"),
    categoryId: z.uuid({ message: "Selecciona una categoría" }),
    // Optional: without a description, the category name is shown
    description: z
        .string({ message: "La descripción no es válida" })
        .trim()
        .max(MAX_DESCRIPTION_CHARACTERS, `La descripción admite hasta ${MAX_DESCRIPTION_CHARACTERS} caracteres`)
        .regex(SAFE_TEXT_REGEX, "La descripción contiene caracteres no permitidos"),
    accountId: z.uuid({ message: "Selecciona una cuenta" }),
    date: z.date({ message: "La fecha no es válida" }),
});
