import z from "zod";

import { checkIsWholeCents } from "src/core/adapters/calculations/domain/helpers/money.helper";

export const CreateBudgeValidatetSchema = z.object({
    amount: z
        .number({ message: "Escribe un monto válido" })
        .positive("El monto debe ser mayor que cero")
        .refine(checkIsWholeCents, "Usa como máximo 2 decimales"),
});
