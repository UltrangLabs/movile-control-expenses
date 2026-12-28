# Ficha de Google Play

> **Borrador.** Describe solo lo que la app hace hoy. Actualízalo cuando haya funciones nuevas.

## Textos

**Nombre** (máximo 30 caracteres)

```text
PocketCap: Control de Gastos
```

**Descripción breve** (máximo 80 caracteres)

```text
Registra gastos e ingresos, controla tu presupuesto y revisa tus reportes.
```

**Descripción completa** (máximo 4000 caracteres)

```text
Descubre en qué se va tu dinero. PocketCap te ayuda a registrar tus gastos e ingresos en segundos y a ver tus finanzas personales con claridad, sin crear una cuenta y sin conexión a internet.

REGISTRA EN SEGUNDOS
• Anota gastos e ingresos con un teclado numérico grande.
• Elige la cuenta y la categoría, y agrega una descripción si quieres.
• Edita o elimina cualquier movimiento cuando lo necesites.

TODAS TUS CUENTAS EN UN SOLO LUGAR
• Crea cuentas de efectivo, banco o tarjeta, con saldo a favor o en deuda.
• El saldo se actualiza con cada movimiento.
• Consulta tu patrimonio total de un vistazo.

CATEGORÍAS A TU MANERA
• Crea categorías con el ícono y el color que prefieras.
• Arrástralas para ordenarlas como te resulte más cómodo.

CONTROLA TU PRESUPUESTO MENSUAL
• Define cuánto quieres gastar al mes, en total y por categoría.
• Mira cuánto llevas gastado, cuánto te queda y si te pasaste.
• Revisa tus ingresos, gastos y ahorro del mes.

REPORTES FÁCILES DE ENTENDER
• Compara tus gastos mes a mes.
• Descubre qué categorías pesan más en tu bolsillo.

TUS DATOS SON TUYOS
• Tu información se guarda en tu dispositivo: nosotros no la recibimos.
• Sin registro, sin anuncios y sin conexión con tu banco.
• Si quieres, protege la app con la huella, el rostro o el PIN de tu teléfono.
• Crea un respaldo en un archivo y restáuralo cuando cambies de teléfono. El archivo no está cifrado, así que guárdalo en un lugar seguro.

Diseñada para teléfonos y tabletas.

PocketCap es una herramienta de registro personal. No es un banco, no mueve dinero y no ofrece asesoría financiera. Los montos se muestran en dólares ($).

¿Tienes dudas o sugerencias? Escríbenos a ultrang.labs@gmail.com
```

**Novedades de la versión 1.0** (máximo 500 caracteres)

```text
Primera versión de PocketCap: registra gastos e ingresos, organiza tus cuentas y categorías, define tu presupuesto mensual, revisa tus reportes y crea respaldos de tus datos.
```

## Datos de la ficha

| Campo                  | Valor propuesto                                                                |
| ---------------------- | ------------------------------------------------------------------------------ |
| Tipo                   | Aplicación                                                                     |
| Categoría              | Finanzas                                                                       |
| Idioma principal       | Español                                                                        |
| Precio                 | [Gratis, por confirmar]                                                        |
| Correo de contacto     | ultrang.labs@gmail.com                                                         |
| Política de privacidad | [URL pública de `src/features/legal/presentation/documents/privacy-policy.md`] |

## Formularios de Play Console

Respuestas propuestas según el código actual. Compáralas con el texto de cada pregunta antes de enviarlas.

| Formulario                 | Respuesta propuesta                                                                                           |
| -------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Seguridad de los datos     | No recopila ni comparte datos: se procesan en el dispositivo y solo salen si el usuario comparte un respaldo. |
| Funciones financieras      | Es obligatorio aunque no haya ninguna. La app solo registra: no presta, no paga y no conecta con bancos.      |
| Anuncios                   | No contiene anuncios.                                                                                         |
| Acceso a la app            | Todas las funciones están disponibles sin iniciar sesión.                                                     |
| Público objetivo           | [Por confirmar: 18 años o más]                                                                                |
| Clasificación de contenido | Sin violencia, contenido sexual, apuestas ni interacción entre usuarios.                                      |

## Imágenes

- [ ] Ícono de 512 × 512. Falta el logo.
- [ ] Gráfico de funciones. Confirmar el tamaño en Play Console.
- [ ] Capturas de teléfono: Inicio, Nuevo Gasto, Cuentas, Categorías, Reportes y Respaldo.
- [ ] Capturas de tableta de las mismas pantallas.

Las capturas deben usar datos de ejemplo, nunca finanzas reales.

## Antes de publicar

- [ ] Publicar la política en una página web pública, sin inicio de sesión. No sirve un PDF.
- [x] Acceso a la política dentro de la app: al abrirla por primera vez y en "Más".
- [ ] Revisión legal de los textos de `src/features/legal/presentation/documents`, incluida la ley aplicable, que no está indicada.
- [ ] Actualizar la fecha de esos textos el día de la publicación.
- [ ] Ocultar o terminar las opciones de "Más" que no hacen nada: Notificaciones, Configuración y Ayuda. También la campana.
- [ ] Confirmar el identificador `com.zerostack.pocketcap`: no se puede cambiar después de publicar.
- [ ] Si la cuenta de Play es personal y se creó después del 13 de noviembre de 2023: prueba cerrada con al menos 12 personas durante 14 días seguidos.
