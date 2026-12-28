import z from "zod";

import { checkIsWholeCents } from "src/core/adapters/calculations/domain/helpers/money.helper";

import { ACCOUNT_ICON } from "src/features/accounts/core/domain/enums/account-icon.enum";
import { ACCOUNT_TYPE } from "src/features/accounts/core/domain/enums/account-type.enum";

const MAX_NAME_CHARACTERS = 30;

export const SaveAccountValidateSchema = z.object({
    name: z
        .string({ message: "Escribe un nombre" })
        .trim()
        .min(1, "Escribe un nombre")
        .max(MAX_NAME_CHARACTERS, `El nombre admite hasta ${MAX_NAME_CHARACTERS} caracteres`),
    type: z.enum(ACCOUNT_TYPE, { message: "Selecciona un tipo de cuenta" }),
    icon: z.enum(ACCOUNT_ICON, { message: "Selecciona un ícono" }),
    initialBalance: z.number({ message: "Escribe un saldo válido" }).refine(checkIsWholeCents, "Usa como máximo 2 decimales"),
});
