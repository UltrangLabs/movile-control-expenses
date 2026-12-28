# Presupuestos

Reglas del presupuesto mensual, del máximo por categoría y del dinero disponible. El código está en `src/features/transactions`, como subdominio `budget`.

## Términos

- **Patrimonio Total:** la suma de los saldos de todas las cuentas. Es lo que el usuario tiene, y se calcula solo.
- **Presupuesto Mensual:** lo que el usuario quiere gastar como máximo en el mes. Lo escribe él.
- **Máximo por categoría:** lo que quiere gastar como máximo en una categoría cada mes. Se guarda en la categoría, como `monthlyLimit`.

## Reglas

- **Mes:** solo cuentan los gastos del mes actual. El conteo empieza de cero cada mes, y lo que sobra no pasa al siguiente. Las transacciones nunca se borran.
- **Estados:** normal por debajo del 80 %, cerca del máximo desde el 80 % y superado por encima del 100 %. Se decide con centavos enteros, no con el porcentaje que se muestra.
- **Exceso:** gastar $72 con un máximo de $60 es 120 %. El 20 % de más se dibuja en negro.
- **Pasarse del presupuesto o de un máximo se permite.** Solo avisa.
- **No se puede gastar más que el Patrimonio Total.** Una cuenta puede quedar en negativo mientras las demás cubran el gasto. El total puede llegar a $0.00, pero no bajar de ahí por un gasto.

## Notificaciones

La campana muestra los presupuestos y máximos del mes que están cerca o superados, del más reciente al más antiguo. El código está en `src/features/notifications`.

- Se calculan con los datos: si el gasto se corrige o se borra, el aviso desaparece.
- La fecha es la del gasto que lo causó.
- Un aviso leído vuelve a ser nuevo si cambia de estado, de máximo o de mes.
- Solo se guarda cuáles se leyeron, en el dispositivo y fuera del respaldo.

## Casos límite

| Caso                                              | Qué ocurre                                                                 |
| ------------------------------------------------- | -------------------------------------------------------------------------- |
| Patrimonio en cero o negativo                     | No se pueden registrar gastos. Los ingresos sí.                            |
| Editar un gasto                                   | No cuenta dos veces: se descuenta su monto anterior.                       |
| Bajar un gasto antiguo con el patrimonio negativo | Se permite, porque no deja menos dinero que antes.                         |
| Eliminar una categoría con máximo                 | El máximo se elimina con ella. La categoría de reemplazo conserva el suyo. |
| Los máximos suman más que el presupuesto          | Se avisa, pero se permite.                                                 |
| Queda más presupuesto que patrimonio              | Se avisa, pero se permite.                                                 |
| Categoría o respaldo anterior, sin máximo         | Se lee como "sin máximo".                                                  |
