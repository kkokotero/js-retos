# Difícil · Torres de Hanói

> «Para mover la torre completa, primero confía en mover una más pequeña.»

## Enunciado resumido

Hay tres postes (`A`, `B`, `C`) y `n` discos de distinto tamaño en `A`. Hay que llevarlos a `C` moviendo uno a la vez y sin poner nunca un disco grande sobre uno pequeño. Se resuelve con recursión y se lleva la cuenta de movimientos con un closure.

### Entradas

- `n`: entero con `0 <= n <= 20` (en `index.js` está en `let n = 20;`).
- Impresión: el callback usa la condición `n <= 10` para decidir si muestra cada movimiento.

### Salidas

- Si `n <= 10`, una línea por movimiento: `El disco 1 se movio de A a C`.
- Siempre el total: `Movimientos totales:  <n>` (dos espacios tras los dos puntos, por los dos argumentos de `console.log`).
- Un `console.assert` compara el total con `2 ** n - 1`.

### Restricciones

- Sin arreglos.
- Caso base explícito: si `n === 0`, retornar sin hacer nada.
- El contador no es global: vive dentro del closure `crearContador`.
- Para `n > 10` solo se imprime el total.

## Solución explicada paso a paso

1. **`crearContador()`** declara `let contador = 0` en su ámbito y devuelve un objeto con dos funciones: `incrementar: () => contador++` y `valor: () => contador`. La variable privada sobrevive gracias al closure.
2. **Caso base.** `hanoi(n, origen, destino, auxiliar, alMover)` retorna de inmediato si `n === 0`.
3. **Paso recursivo 1.** `hanoi(n - 1, origen, auxiliar, destino, alMover)` mueve la torre pequeña al poste auxiliar.
4. **Movimiento del disco mayor.** `alMover(n, origen, destino)` avisa del movimiento del disco `n` al destino.
5. **Paso recursivo 2.** `hanoi(n - 1, auxiliar, destino, origen, alMover)` mueve la torre pequeña del auxiliar al destino.
6. **Callback.** En la llamada principal se pasa una flecha que incrementa el contador y, si `n <= 10`, imprime el movimiento.
7. **Verificación.** `total = contador.valor()` y `esperado = 2 ** n - 1`; `console.assert` confirma que coinciden.

### Traza del ejemplo `n = 3`

Orden real de salida del programa:

| # | Movimiento |
| --- | --- |
| 1 | `El disco 1 se movio de A a C` |
| 2 | `El disco 2 se movio de A a B` |
| 3 | `El disco 1 se movio de C a B` |
| 4 | `El disco 3 se movio de A a C` |
| 5 | `El disco 1 se movio de B a A` |
| 6 | `El disco 2 se movio de B a C` |
| 7 | `El disco 1 se movio de A a C` |

Total: `Movimientos totales:  7` = `2 ** 3 - 1` = 7 ✓

Secuencia de llamadas (lista de la pila): `hanoi(3,A,C,B)` → `hanoi(2,A,B,C)` → `hanoi(1,A,C,B)` → `hanoi(0,A,B,C)` (caso base).

## Tabla de pruebas

Los cuatro primeros casos son del enunciado; los dos últimos son propios. **Obtenido** es la salida real al cambiar `n` en `index.js`.

| # | Entrada | Resultado esperado | Resultado obtenido |
| --- | --- | --- | --- |
| 1 | `n = 1` | `Mover disco 1 de A a C · Total: 1` | `El disco 1 se movio de A a C` / `Movimientos totales:  1` ✓ |
| 2 | `n = 3` | 7 movimientos, empezando por disco 1 de A a C y disco 2 de A a B · `Total: 7` | 7 líneas (las de la traza) / `Movimientos totales:  7` ✓ |
| 3 | `n = 0` | Sin movimientos · `Total: 0` | `Movimientos totales:  0` ✓ |
| 4 | `n = 20`, sin imprimir | `Total: 1048575` | `Movimientos totales:  1048575` ✓ |
| 5 | `n = 2` | 3 movimientos · `Total: 3` | Disco 1 de A a B, disco 2 de A a C, disco 1 de B a C / `Movimientos totales:  3` ✓ |
| 6 | `n = 4` | 15 movimientos · `Total: 15` | 15 líneas / `Movimientos totales:  15` ✓ |

La aserción `total === 2 ** n - 1` pasa en todos los casos.

## Complejidad

- **Temporal: O(2^n).** La recurrencia es `T(n) = 2·T(n-1) + O(1)`, cuya solución es `2^n - 1` movimientos. Para `n = 20` son 1.048.575 llamadas a `alMover`. Imprimir cada movimiento añade el costo de E/S, pero no cambia el orden.
- **Espacial: O(n).** La pila de llamadas alcanza profundidad `n` (20 como máximo en el enunciado). El closure guarda un solo número, y no se usan arreglos.

