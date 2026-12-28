export interface Currency {
    readonly code: string;
    readonly name: string;
    /** Decides the symbol and the separators. */
    readonly locale: string;
    /** Used to suggest the currency. Some devices still use the old names of the zones. */
    readonly timeZones: readonly string[];
}

const ARGENTINA_PREFIX = "America/Argentina/";

export const CURRENCIES = [
    {
        code: "USD",
        name: "Dólar estadounidense",
        locale: "en-US",
        timeZones: ["America/Guayaquil", "Pacific/Galapagos", "America/El_Salvador", "America/Puerto_Rico", "America/Panama"],
    },
    { code: "EUR", name: "Euro", locale: "es-ES", timeZones: ["Europe/Madrid", "Atlantic/Canary", "Africa/Ceuta"] },
    {
        code: "ARS",
        name: "Peso argentino",
        locale: "es-AR",
        timeZones: ["America/Buenos_Aires", "America/Cordoba", "America/Mendoza", ARGENTINA_PREFIX],
    },
    { code: "BOB", name: "Boliviano", locale: "es-BO", timeZones: ["America/La_Paz"] },
    {
        code: "BRL",
        name: "Real brasileño",
        locale: "pt-BR",
        timeZones: [
            "America/Sao_Paulo",
            "America/Fortaleza",
            "America/Bahia",
            "America/Recife",
            "America/Manaus",
            "America/Belem",
        ],
    },
    {
        code: "CLP",
        name: "Peso chileno",
        locale: "es-CL",
        timeZones: ["America/Santiago", "America/Punta_Arenas", "Pacific/Easter"],
    },
    { code: "COP", name: "Peso colombiano", locale: "es-CO", timeZones: ["America/Bogota"] },
    { code: "CRC", name: "Colón costarricense", locale: "es-CR", timeZones: ["America/Costa_Rica"] },
    { code: "DOP", name: "Peso dominicano", locale: "es-DO", timeZones: ["America/Santo_Domingo"] },
    { code: "GTQ", name: "Quetzal guatemalteco", locale: "es-GT", timeZones: ["America/Guatemala"] },
    { code: "HNL", name: "Lempira hondureño", locale: "es-HN", timeZones: ["America/Tegucigalpa"] },
    {
        code: "MXN",
        name: "Peso mexicano",
        locale: "es-MX",
        timeZones: [
            "America/Mexico_City",
            "America/Monterrey",
            "America/Merida",
            "America/Cancun",
            "America/Chihuahua",
            "America/Hermosillo",
            "America/Mazatlan",
            "America/Tijuana",
            "America/Matamoros",
            "America/Ojinaga",
            "America/Ciudad_Juarez",
            "America/Bahia_Banderas",
        ],
    },
    { code: "NIO", name: "Córdoba nicaragüense", locale: "es-NI", timeZones: ["America/Managua"] },
    { code: "PEN", name: "Sol peruano", locale: "es-PE", timeZones: ["America/Lima"] },
    { code: "PYG", name: "Guaraní paraguayo", locale: "es-PY", timeZones: ["America/Asuncion"] },
    { code: "UYU", name: "Peso uruguayo", locale: "es-UY", timeZones: ["America/Montevideo"] },
    { code: "VES", name: "Bolívar venezolano", locale: "es-VE", timeZones: ["America/Caracas"] },
] as const satisfies readonly Currency[];

export type CurrencyCode = (typeof CURRENCIES)[number]["code"];

export const CURRENCY_CODES = CURRENCIES.map(({ code }) => code);

export const DEFAULT_CURRENCY_CODE: CurrencyCode = "USD";
