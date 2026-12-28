import z from "zod";

import { checkIsWholeCents } from "src/core/adapters/calculations/domain/helpers/money.helper";

export const CreateBudgeValidatetSchema = z.object({
    amount: z
        .number({ message: "El monto no es válido" })
        .positive("El presupuesto debe ser mayor que cero")
        .refine(checkIsWholeCents, "Usa como máximo 2 decimales"),
});
