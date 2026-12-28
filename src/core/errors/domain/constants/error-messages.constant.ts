/** What the user reads when the real cause is technical. The cause itself never reaches the screen. */
export const ERROR_MESSAGES = {
    UNEXPECTED: "Algo salió mal. Inténtalo de nuevo.",
    LOAD: "No se pudieron cargar tus datos. Cierra la app y vuelve a abrirla.",
    SAVE: "No se pudieron guardar los cambios. Revisa el espacio libre de tu teléfono e inténtalo de nuevo.",
    DAMAGED_DATA: "Algunos de tus datos están dañados. Puedes recuperarlos con un respaldo en Más → Respaldo y Restauración.",
    INCOMPLETE_CHANGE: "El cambio no se completó y algunos datos pueden haber cambiado. Revísalos o restaura un respaldo.",
    INVALID_FORM: "Revisa los datos e inténtalo de nuevo",
} as const;
