import z from "zod";

import { CATEGORY_COLOR } from "src/features/transactions/core/domain/enums/category-color.enum";
import { CATEGORY_ICON } from "src/features/transactions/core/domain/enums/category-icon.enum";

const MAX_NAME_CHARACTERS = 30;

export const SaveCategoryValidateSchema = z.object({
    name: z
        .string({ message: "Escribe un nombre" })
        .trim()
        .min(1, "Escribe un nombre")
        .max(MAX_NAME_CHARACTERS, `El nombre admite hasta ${MAX_NAME_CHARACTERS} caracteres`),
    icon: z.enum(CATEGORY_ICON, { message: "Selecciona un ícono" }),
    color: z.enum(CATEGORY_COLOR, { message: "Selecciona un color" }),
});
