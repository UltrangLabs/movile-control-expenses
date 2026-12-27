import z from "zod";

export const CreateBudgeValidatetSchema = z.object({
    amount: z.number({ message: "El monto no es válido" }).positive("El presupuesto debe ser mayor que cero"),
});
