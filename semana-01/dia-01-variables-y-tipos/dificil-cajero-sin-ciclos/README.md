# Difícil · Cajero sin ciclos: desglose de billetes

> «El cajero no piensa en billetes, piensa en divisiones y residuos.»

## Enunciado resumido

Un cajero automático de prueba debe entregar un monto en pesos usando la **menor cantidad de piezas posible**. Las denominaciones disponibles son 100.000, 50.000, 20.000, 10.000, 5.000 y 2.000 pesos, más una moneda de 1.000. El reto se resuelve con división entera, residuo y asignación compuesta, sin ciclos ni arreglos.

### Entradas

Una constante `monto`: entero `>= 0` y múltiplo de `1.000`. No se valida.

### Salidas

Siete líneas con la cantidad de cada denominación, de mayor a menor, y una línea final con el total:

```text
100.000 x1
50.000 x1
20.000 x1
10.000 x1
5.000 x1
2.000 x1
1.000 x0
Total piezas: 6
```

### Restricciones

- Sin ciclos ni arreglos: **una línea de cálculo por denominación**.
- Sin condicionales: se imprimen también las denominaciones con `0` unidades.
- Actualizar el restante con `%=` (o `-=`) después de cada denominación.
- Sumar las piezas en `totalPiezas` con `+=`.
- Usar separador numérico (`100_000`) y nombres descriptivos en camelCase.
- Solo `let` y `const`; sin `var`.

## Análisis: fórmulas como en PSeInt

Para cada denominación `D`:

```text
billeteD <- TRUNCAR(restante / D)
restante <- restante MOD D
totalPiezas <- totalPiezas + billeteD
```

En JavaScript, con asignación compuesta:

```js
const b100 = Math.floor(restante / 100_000);
restante %= 100_000;
totalPiezas += b100;
```

Y así sucesivamente para `50_000`, `20_000`, `10_000`, `5_000`, `2_000` y `1_000`.

## Solución explicada paso a paso

1. **Constantes.** Se declara `monto` y una constante por denominación (`BILLETE_100 = 100_000`, `BILLETE_50 = 50_000`, …, `MONEDA_1000 = 1_000`).
2. **Restante.** `let restante = monto` es la única variable mutable; se va reduciendo con `%=`.
3. **Desglose voraz.** Para cada denominación, de mayor a menor:
   - `const b100 = Math.floor(restante / 100_000)` calcula cuántas caben.
   - `restante %= 100_000` descuenta lo entregado y deja lo que falta.
   - `totalPiezas += b100` acumula la cantidad de piezas.
4. **Total.** `totalPiezas` se inicializa en `0` y se incrementa siete veces con `+=`.
5. **Salida.** Se imprimen las siete denominaciones (incluidas las que dan `0`) y el total, usando template literals.

### ¿Por qué funciona la estrategia voraz?

Tomar siempre la denominación más grande posible es óptimo con este conjunto porque cada pieza mayor equivale a **al menos dos** piezas del sistema menor:

- `100.000 = 2 × 50.000`
- `50.000 = 2 × 20.000 + 10.000`
- `20.000 = 2 × 10.000`
- `10.000 = 2 × 5.000`
- `5.000 = 2 × 2.000 + 1.000`
- `2.000 = 2 × 1.000`

Sustituir una pieza grande por piezas pequeñas siempre aumenta (o al menos no disminuye) el número total de piezas. Por tanto, elegir la mayor en cada paso maximize el aprovechamiento y minimiza el total. Como `monto` es múltiplo de 1.000, el residuo final siempre es `0` y no quedan centavos sin desglosar.

### Traza del ejemplo `monto = 187000`

| Paso | Denominación | `restante` antes | `Math.floor(restante / D)` | `restante` después de `%=` | `totalPiezas` |
| --- | --- | --- | --- | --- | --- |
| 1 | 100.000 | 187.000 | 1 | 87.000 | 1 |
| 2 | 50.000 | 87.000 | 1 | 37.000 | 2 |
| 3 | 20.000 | 37.000 | 1 | 17.000 | 3 |
| 4 | 10.000 | 17.000 | 1 | 7.000 | 4 |
| 5 | 5.000 | 7.000 | 1 | 2.000 | 5 |
| 6 | 2.000 | 2.000 | 1 | 0 | 6 |
| 7 | 1.000 | 0 | 0 | 0 | 6 |

Resultado: `100.000 x1, 50.000 x1, 20.000 x1, 10.000 x1, 5.000 x1, 2.000 x1, 1.000 x0 · Total piezas: 6.`

## Tabla de pruebas

Los cuatro primeros casos son del enunciado; los dos últimos son propios.

| # | Entrada | Resultado esperado (compacto) | Resultado obtenido |
| --- | --- | --- | --- |
| 1 | `monto = 187000` | `100.000 x1, 50.000 x1, 20.000 x1, 10.000 x1, 5.000 x1, 2.000 x1, 1.000 x0 · Total piezas: 6` | Pendiente de ejecutar `node index.js` |
| 2 | `monto = 9000` | `100.000 x0, 50.000 x0, 20.000 x0, 10.000 x0, 5.000 x1, 2.000 x2, 1.000 x0 · Total piezas: 3` | Pendiente de ejecutar `node index.js` |
| 3 | `monto = 0` | Todas las denominaciones en `0` · `Total piezas: 0` | Pendiente de ejecutar `node index.js` |
| 4 | `monto = 1000` | `100.000 x0, 50.000 x0, 20.000 x0, 10.000 x0, 5.000 x0, 2.000 x0, 1.000 x1 · Total piezas: 1` | Pendiente de ejecutar `node index.js` |
| 5 | `monto = 456000` | `100.000 x4, 50.000 x1, 20.000 x0, 10.000 x0, 5.000 x1, 2.000 x0, 1.000 x1 · Total piezas: 7` | Pendiente de ejecutar `node index.js` |
| 6 | `monto = 137000` | `100.000 x1, 50.000 x0, 20.000 x1, 10.000 x1, 5.000 x1, 2.000 x1, 1.000 x0 · Total piezas: 5` | Pendiente de ejecutar `node index.js` |

> Cada fila representa 7 líneas de denominaciones más la línea `Total piezas: N`. La columna **Obtenido** se completa al implementar `index.js` y ejecutar cada caso. Los resultados esperados ya están calculados con la traza voraz.

## Complejidad

- **Temporal: O(1).** Hay exactamente siete desgloses, cada uno con una división, un módulo y una suma, más ocho líneas de salida. El número de operaciones es fijo y no crece con `monto`; un bucle habría sido `O(k)` con `k` denominaciones, pero aquí `k = 7` es constante.
- **Espacial: O(1).** Se usan 7 constantes de denominación, `monto`, `restante`, `totalPiezas` y 7 constantes de conteo (`b100`, `b50`, …). Son siempre las mismas variables sin importar el monto, así que el consumo de memoria es constante.
