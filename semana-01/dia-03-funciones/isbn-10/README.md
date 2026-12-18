# Medio · Validador ISBN-10

> «Un dígito de control es una pregunta que el número se hace a sí mismo.»

## Enunciado resumido

La biblioteca Libro Abierto recibe ISBN-10 escritos a mano y muchos tienen errores. Un ISBN-10 tiene 10 caracteres: 9 dígitos y un dígito de control que puede ser `0-9` o `X` (que vale 10). Es válido si la suma de cada dígito multiplicado por su peso (`10, 9, 8 ... 1`) es divisible entre 11. El algoritmo se divide en tres funciones pequeñas y puras.

### Entradas

Un string `isbn` sin guiones, pasado a `esIsbn10Valido(isbn)`.

### Salidas

`true` si el ISBN es válido, `false` si no lo es. Cada caso se comprueba con `console.assert`.

### Restricciones

- Cada función tiene una sola responsabilidad; no se usan variables globales.
- Sin arreglos ni métodos de string avanzados: solo `length`, índice `[i]` y `toUpperCase`.
- Se usan dos sintaxis de función: declaración (`function`) y flecha (`=>`).
- Peso del carácter en posición `i`: `10 - i`.

## Firma de las funciones

| Función | Parámetros | Retorno |
| --- | --- | --- |
| `esDigito` | `caracter` (string de 1 carácter) | boolean |
| `valorCaracter` | `caracter` (string), `posicion` (number) | number \| `null` |
| `esIsbn10Valido` | `isbn` (string) | boolean |

```js
const esDigito = (caracter) => caracter >= "0" && caracter <= "9";
function valorCaracter(caracter, posicion) { /* ... */ }
function esIsbn10Valido(isbn) { /* ... */ }
```

## Solución explicada paso a paso

1. **`esDigito`** compara el carácter con `"0"` y `"9"` usando `>=` y `<=`. Es una función flecha.
2. **`valorCaracter`** devuelve `10` si `caracter.toUpperCase() === "X"` **y** `posicion === 9`; si es dígito devuelve `Number(caracter)`; en otro caso `null`.
3. **`esIsbn10Valido`** corta de inmediato con `false` si `isbn.length !== 10`.
4. Recorre el string con `for`, obtiene `valorCaracter(isbn[i], i)` y acumula `suma += valor * (10 - i)`.
5. Si algún valor es `null`, retorna `false` (carácter inválido).
6. Al terminar, retorna `suma % 11 === 0`.
7. Las funciones son puras: solo dependen de sus parámetros y no leen ni modifican estado externo.

### Traza del ejemplo `"123456789X"`

| `i` | Carácter | `valorCaracter` | Peso `10 - i` | Aporte | `suma` acumulada |
| --- | --- | --- | --- | --- | --- |
| 0 | `"1"` | 1 | 10 | 10 | 10 |
| 1 | `"2"` | 2 | 9 | 18 | 28 |
| 2 | `"3"` | 3 | 8 | 24 | 52 |
| 3 | `"4"` | 4 | 7 | 28 | 80 |
| 4 | `"5"` | 5 | 6 | 30 | 110 |
| 5 | `"6"` | 6 | 5 | 30 | 140 |
| 6 | `"7"` | 7 | 4 | 28 | 168 |
| 7 | `"8"` | 8 | 3 | 24 | 192 |
| 8 | `"9"` | 9 | 2 | 18 | 210 |
| 9 | `"X"` | 10 | 1 | 10 | 220 |

`220 % 11 === 0` → `true`.

## Tabla de pruebas

Los cinco primeros casos son del enunciado; los dos últimos son propios. **Obtenido** es el valor que devuelve `esIsbn10Valido` al ejecutar el código.

| # | Entrada | Resultado esperado | Resultado obtenido |
| --- | --- | --- | --- |
| 1 | `"0306406152"` | `true` | `true` ✓ |
| 2 | `"123456789X"` | `true` | `true` ✓ |
| 3 | `"0306406153"` | `false` | `false` ✓ |
| 4 | `"12345"` | `false` | `false` ✓ |
| 5 | `"X123456789"` | `false` | `false` ✓ |
| 6 | `"0000000000"` | `true` (suma 0, divisible entre 11) | `true` ✓ |
| 7 | `"123456789H"` | `false` (`H` no es dígito ni `X` final) | `false` ✓ |

Las siete aserciones se verifican con `node index.js`.

## Complejidad

- **Temporal: O(1).** El `for` recorre como máximo 10 caracteres, porque la longitud se valida antes; el número de iteraciones es constante e independiente del contenido. De forma general con longitud `L` sería `O(L)`.
- **Espacial: O(1).** Solo se usan escalares (`suma`, `i`, `valor`) y los parámetros; no hay arreglos ni estructuras auxiliares.
