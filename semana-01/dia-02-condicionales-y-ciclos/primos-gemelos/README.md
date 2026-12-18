# Difícil · Primos gemelos

> «Los primos son solitarios, pero algunos viajan en pareja.»

## Enunciado resumido

Dos números primos son gemelos si su diferencia es 2, como `(11, 13)`. Hay que listar todas las parejas de primos gemelos hasta un límite `N` usando ciclos anidados y medir el costo con análisis Big O. La versión vigente del programa usa solo ciclos y variables: la implementación anterior con funciones quedó comentada al inicio del archivo.

### Entradas

La constante de trabajo `let n = 100;` dentro de `index.js`. Para probar otros casos se cambia ese valor. El límite del enunciado es `N <= 100_000`.

### Salidas

- Con parejas: `Contador: <cantidad> (3, 5) (5, 7) ... ` — el string de parejas termina con un espacio.
- Sin parejas: `Contador: 0 `.
- Entrada no válida: `Entrada inválida: N debe ser mayor a 2`.

`console.log` recibe dos argumentos (`` `Contador: ${contador}` `` y `parejas`), por eso se imprimen separados por un espacio.

### Restricciones

- Sin funciones activas ni arreglos: todo se resuelve con `for` y variables.
- Primalidad probando divisores hasta `Math.sqrt(n)`.
- Acumular las parejas en un string con `+=`.

## Algoritmo y optimización

Si `n` es compuesto, existe un factor menor o igual que `√n`: si `a > √n`, el otro factor `n / a` es menor que `√n`. Por eso basta probar divisores `j` mientras `j <= Math.sqrt(i)`. El ciclo externo recorre `i` desde 2 hasta `n - 1` y la condición final `(i + 2) <= n` evita parejas que se pasan del límite.

## Solución explicada paso a paso

1. **Estado inicial.** `n`, `contador = 0` y `parejas = ""`.
2. **Validación.** Si `n <= 2`, se imprime `Entrada inválida: N debe ser mayor a 2` y no se ejecutan los ciclos.
3. **Ciclo externo.** `for (let i = 2; i < n; i++)`.
4. **Primalidad de `i`.** `esPrimoI` empieza en `true`; el ciclo `for (let j = 2; j <= Math.sqrt(i); j++)` lo pasa a `false` si `i % j === 0`.
5. **Primalidad de `i + 2`.** El mismo procedimiento con `esPrimoSiguiente` y `(i + 2) % j`.
6. **Condición de pareja.** Si ambos son primos y `(i + 2) <= n`, se incrementa `contador` y se agrega `(${i}, ${i + 2}) ` a `parejas` con `+=`.
7. **Salida.** Se ejecuta ``console.log(`Contador: ${contador}`, parejas)``.

### Traza del ejemplo `n = 20`

| `i` | `esPrimoI` | `esPrimoSiguiente` (`i+2`) | `i+2 <= 20` | Pareja | `contador` |
| --- | --- | --- | --- | --- | --- |
| 2 | true | false (4) | sí | — | 0 |
| 3 | true | true (5) | sí | `(3, 5)` | 1 |
| 4 | false | false (6) | sí | — | 1 |
| 5 | true | true (7) | sí | `(5, 7)` | 2 |
| 6 | false | false (8) | sí | — | 2 |
| 7 | true | false (9) | sí | — | 2 |
| 8 | false | false (10) | sí | — | 2 |
| 9 | false | true (11) | sí | — | 2 |
| 10 | false | false (12) | sí | — | 2 |
| 11 | true | true (13) | sí | `(11, 13)` | 3 |
| 12 | false | false (14) | sí | — | 3 |
| 13 | true | false (15) | sí | — | 3 |
| 14 | false | false (16) | sí | — | 3 |
| 15 | false | true (17) | sí | — | 3 |
| 16 | false | false (18) | sí | — | 3 |
| 17 | true | true (19) | sí | `(17, 19)` | 4 |
| 18 | false | false (20) | sí | — | 4 |
| 19 | true | false (21) | no | — | 4 |

Resultado: `Contador: 4 (3, 5) (5, 7) (11, 13) (17, 19) `.

## Tabla de pruebas

Los cuatro primeros casos son del enunciado; los dos últimos son propios. Los valores de **Obtenido** salieron de ejecutar el programa con cada `n`.

| # | Entrada | Resultado esperado | Resultado obtenido |
| --- | --- | --- | --- |
| 1 | `n = 20` | `Contador: 4 (3, 5) (5, 7) (11, 13) (17, 19) ` | `Contador: 4 (3, 5) (5, 7) (11, 13) (17, 19) ` ✓ |
| 2 | `n = 6` | `Contador: 1 (3, 5) ` | `Contador: 1 (3, 5) ` ✓ |
| 3 | `n = 4` | `Contador: 0 ` | `Contador: 0 ` ✓ |
| 4 | `n = 1` | `Entrada inválida: N debe ser mayor a 2` | `Entrada inválida: N debe ser mayor a 2` ✓ |
| 5 | `n = 10` | `Contador: 2 (3, 5) (5, 7) ` | `Contador: 2 (3, 5) (5, 7) ` ✓ |
| 6 | `n = 14` | `Contador: 3 (3, 5) (5, 7) (11, 13) ` | `Contador: 3 (3, 5) (5, 7) (11, 13) ` ✓ |

## Complejidad

- **Temporal: O(N · √N).** El ciclo externo va hasta `N` y por cada `i` se ejecutan dos ciclos internos de hasta `√i` y `√(i+2)` iteraciones. Sumado, el costo crece como `N · √N`.
- **Espacial: O(1) de cálculo.** Solo escalares (`n`, `contador`, `parejas`, `i`, `j`, `esPrimoI`, `esPrimoSiguiente`). El string `parejas` crece con el número de parejas, así que la memoria de salida es `O(k)` con `k` parejas.

## Medición

La medición se reporta como cantidad de parejas encontradas para distintos valores de `N`:

| N | Parejas (`contador`) |
| --- | --- |
| 20 | 4 |
| 100 | 8 |
| 1.000 | 35 |
| 10.000 | 205 |

