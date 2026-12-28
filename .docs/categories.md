# Categorías

Reglas de negocio e íconos de las categorías. El código está en `src/features/transactions`, como subdominio `category`.

## Datos

Cada categoría guarda `id`, `name`, `icon`, `color` y `monthlyLimit`, el máximo de dinero al mes (ver [Presupuestos](budgets.md)). El orden es el de la lista guardada.

Las transacciones solo guardan `categoryId`. El nombre, el ícono y el color se leen de la categoría, así que un cambio se ve en todas sus transacciones.

## Reglas

- **Nombre:** obligatorio, hasta 30 caracteres y sin repetir. No distingue mayúsculas: "Ocio" y "ocio" son el mismo nombre.
- **Ícono y color:** solo valores de `CATEGORY_ICON` y `CATEGORY_COLOR`.
- **Categoría nueva:** se agrega al final.
- **Descripción de una transacción:** es opcional. Si está vacía, se muestra el nombre de la categoría.

## Casos límite

| Caso                                     | Qué ocurre                                                                             |
| ---------------------------------------- | -------------------------------------------------------------------------------------- |
| Eliminar una categoría en uso            | Hay que elegir a qué categoría pasan sus transacciones. Se mueven antes de eliminarla. |
| Eliminar la última categoría             | No se permite: toda transacción necesita una.                                          |
| Falla el guardado del orden              | Se muestra el error y vuelve el orden anterior.                                        |
| El orden no incluye alguna categoría     | Esa categoría queda al final. Reordenar nunca elimina.                                 |
| El ícono guardado no está en el catálogo | Se muestra "Otros" (`other`), y la app sigue funcionando.                              |

## Íconos

Se guarda el identificador. La imagen o el emoji se definen en `presentation/constants/category-icons.constant.ts`.

| Identificador   | Nombre        | Se muestra                       |
| --------------- | ------------- | -------------------------------- |
| `food`          | Comida        | `public/icono_comida.svg`        |
| `transport`     | Transporte    | 🚗                               |
| `leisure`       | Ocio          | `public/icono_ocio.svg`          |
| `health`        | Salud         | `public/icono_salud.svg`         |
| `shopping`      | Compras       | 🛍️                               |
| `services`      | Servicios     | ⚡                               |
| `education`     | Educación     | 📚                               |
| `home`          | Casa          | `public/icono_casa.svg`          |
| `savings`       | Ahorro        | `public/icono_ahorro.svg`        |
| `subscriptions` | Suscripciones | `public/icono_suscripciones.svg` |
| `payments`      | Pagos         | `public/icono_gastos.svg`        |
| `salary`        | Sueldo        | 💼                               |
| `travel`        | Viajes        | ✈️                               |
| `pets`          | Mascotas      | 🐾                               |
| `gifts`         | Regalos       | 🎁                               |
| `other`         | Otros         | 📦                               |

**Para agregar un ícono:** añade el identificador a `CATEGORY_ICON` y sus datos a `CATEGORY_ICONS`; TypeScript avisa si falta uno de los dos. No cambies un identificador publicado, porque está en los datos guardados de los usuarios.
