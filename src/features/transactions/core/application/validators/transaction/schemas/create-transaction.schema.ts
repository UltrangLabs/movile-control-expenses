import z from "zod";

import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";

const MIN_CATEGORY_NAME_CHARACTERS = 3;
const SAFE_TEXT_REGEX = /^[a-zA-Z0-9\s\-_.,!¡?¿@ñÑáéíóúÁÉÍÓÚ]+$/;

export const CreateTransactionValidateSchema = z.object({
    type: z.enum(TRANSACTION_TYPE, { message: "El tipo no es válido" }),
    amount: z.number({ message: "El monto no es válido" }).positive("El monto debe ser mayor que cero"),
    categoryId: z.uuid({ message: "Selecciona una categoría" }),
    categoryName: z
        .string({ message: "La categoría no es válida" })
        .min(MIN_CATEGORY_NAME_CHARACTERS, "La categoría no es válida")
        .regex(SAFE_TEXT_REGEX, "La categoría contiene caracteres no permitidos"),
    description: z
        .string({ message: "La descripción no es válida" })
        .trim()
        .min(1, "Escribe una descripción")
        .regex(SAFE_TEXT_REGEX, "La descripción contiene caracteres no permitidos"),
    accountId: z.uuid({ message: "Selecciona una cuenta" }),
    date: z.date({ message: "La fecha no es válida" }),
});
