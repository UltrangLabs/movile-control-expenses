import z from "zod";

import { TRANSACTION_TYPE } from "src/features/transactions/core/domain/enums/transaction.enum";

const SAFE_TEXT_REGEX = /^[a-zA-Z0-9\s\-_.,!¡?¿@ñÑáéíóúÁÉÍÓÚ]*$/;

export const CreateTransactionValidateSchema = z.object({
    type: z.enum(TRANSACTION_TYPE, { message: "El tipo no es válido" }),
    amount: z.number({ message: "El monto no es válido" }).positive("El monto debe ser mayor que cero"),
    categoryId: z.uuid({ message: "Selecciona una categoría" }),
    // Optional: without a description, the category name is shown
    description: z
        .string({ message: "La descripción no es válida" })
        .trim()
        .regex(SAFE_TEXT_REGEX, "La descripción contiene caracteres no permitidos"),
    accountId: z.uuid({ message: "Selecciona una cuenta" }),
    date: z.date({ message: "La fecha no es válida" }),
});
