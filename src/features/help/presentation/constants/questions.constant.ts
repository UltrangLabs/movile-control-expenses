interface HelpTopic {
    readonly title: string;
    readonly questions: readonly { readonly question: string; readonly answer: string }[];
}

export const HELP_TOPICS: readonly HelpTopic[] = [
    {
        title: "Cuentas y transacciones",
        questions: [
            {
                question: "¿Cómo registro un gasto o un ingreso?",
                answer: "Toca el botón +, elige Gasto o Ingreso, la cuenta y la categoría, escribe el monto y guarda.",
            },
            {
                question: "¿Por qué no puedo guardar un gasto?",
                answer: "Un gasto no puede ser mayor que el dinero que tienes entre todas tus cuentas. Registra primero un ingreso o edita el saldo inicial de una cuenta.",
            },
            {
                question: "¿Una cuenta puede quedar en negativo?",
                answer: "Sí, por ejemplo una tarjeta con deuda, siempre que el dinero de tus otras cuentas la cubra.",
            },
            {
                question: "¿Qué es el Patrimonio Total?",
                answer: "Es la suma de los saldos de todas tus cuentas. Las deudas se restan.",
            },
        ],
    },
    {
        title: "Presupuestos",
        questions: [
            {
                question: "¿Qué pasa cuando empieza otro mes?",
                answer: "El conteo del presupuesto empieza de cero. Tus transacciones se conservan y puedes verlas en Gastos y en Reportes.",
            },
            {
                question: "¿Qué significa la parte negra del gráfico?",
                answer: "Es lo que gastaste por encima de tu máximo. Si tu máximo es 60 y gastaste 72, verás 120%: el 20% de más está en negro.",
            },
            {
                question: "¿Cuándo recibo un aviso?",
                answer: "Cuando llegas al 80% de tu presupuesto mensual o del máximo de una categoría, y cuando te pasas. Los avisos se ven en la campana, dentro de la app.",
            },
        ],
    },
    {
        title: "Tus datos",
        questions: [
            {
                question: "¿Dónde se guardan mis datos?",
                answer: "Solo en tu dispositivo. Nosotros no los recibimos y la app funciona sin internet.",
            },
            {
                question: "¿Cómo paso mis datos a otro teléfono?",
                answer: "En Más → Respaldo y Restauración, crea un respaldo y envíalo a tu otro teléfono. Allí, abre la misma pantalla y restaura el archivo. El archivo contiene tu información financiera, así que no lo compartas con otras personas.",
            },
            {
                question: "¿Qué pasa si desinstalo la app?",
                answer: "Puedes perder tus datos. Crea antes un respaldo y guárdalo fuera de la app.",
            },
            {
                question: "¿La app guarda mi huella o mi PIN?",
                answer: "No. Si activas la verificación en Más → Seguridad, la hace Android. La app solo sabe si fue correcta.",
            },
            {
                question: "¿Cambiar la moneda convierte mis montos?",
                answer: "No. Solo cambia el símbolo y el formato con que se muestran.",
            },
        ],
    },
];
