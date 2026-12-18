# Medio · Días del mes

> «Un año bisiesto no es cada cuatro años, es una regla con excepciones.»

## Enunciado resumido

Una app de reservas necesita saber cuántos días tiene un mes para dibujar su calendario. La regla de años bisiestos tiene excepciones: es bisiesto si es divisible entre 4, **excepto** los divisibles entre 100, **salvo** que también sean divisibles entre 400. Hay que validar las entradas, determinar el año bisiesto con una sola expresión lógica y usar `switch` con agrupación de casos.

### Entradas

`mes` y `anio`, recibidos por la función `diasDelMes(mes, anio)`. El mes se convierte con `Number(mes)` dentro del `switch`; el año se usa directamente en la expresión bisiesta.

### Salidas

- El número de días del mes (`28`, `29`, `30` o `31`).
- `Entrada inválida: el mes debe estar entre 1 y 12` para un mes fuera de rango.
- `Entrada inválida: debe ingresar el mes como número` cuando el mes llega como texto.

### Restricciones

- Usar `===` (nunca `==`) en las comparaciones.
- No usar arreglos ni objetos.
- Agrupar casos en el `switch` e incluir `default:`.
- Expresión bisiesta única con operadores lógicos y `%`.

## Análisis: la regla bisiesta

Expresión usada en `esBisiesto(anio)`:

```js
(anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0
```

### Tabla de verdad

| ÷4 (A) | ÷100 (B) | ÷400 (C) | `A && !B` | C | Resultado | Ejemplo |
| --- | --- | --- | --- | --- | --- | --- |
| No | No | No | No | No | **No bisiesto** | 2023 |
| Sí | No | No | Sí | No | **Bisiesto** | 2024 |
| Sí | Sí | No | No | No | **No bisiesto** | 1900 |
| Sí | Sí | Sí | No | Sí | **Bisiesto** | 2000 |

Las cuatro combinaciones restantes no pueden ocurrir: si un número es divisible entre 100 también lo es entre 4 (B ⇒ A), y si es divisible entre 400 también lo es entre 100 (C ⇒ B).

## Solución explicada paso a paso

1. **`esBisiesto(anio)`.** Evalúa la expresión única y devuelve `true` o `false` mediante el operador ternario `? true : false`.
2. **`diasDelMes(mes, anio)`.** Convierte el mes con `Number(mes)` y lo evalúa en un `switch`.
3. **Agrupación de 31 días.** Los casos `1, 3, 5, 7, 8, 10, 12` no tienen `break` entre ellos y devuelven `31`.
4. **Agrupación de 30 días.** Los casos `4, 6, 9, 11` devuelven `30`.
5. **Febrero.** El caso `2` devuelve `29` si `esBisiesto(anio)`, si no `28`.
6. **`default:`.** Si `typeof(mes) === "string"` devuelve el mensaje de mes como número; en caso contrario, el de rango.
7. **Impresión.** `console.log(diasDelMes(2, 2024))` muestra `29`.

### Traza del ejemplo `mes = 2`, `anio = 1900`

| Paso | Cálculo | Resultado |
| --- | --- | --- |
| 1 | `Number(2)` | `2` |
| 2 | `1900 % 4 === 0` | `true` |
| 3 | `1900 % 100 !== 0` | `false` → `true && false` = `false` |
| 4 | `1900 % 400 === 0` | `false` |
| 5 | `false \|\| false` | `esBisiesto(1900)` = `false` |
| 6 | `switch (2)` → `case 2` → `false ? 29 : 28` | `28` |
| 7 | Salida | `28` |

## Tabla de pruebas

Los seis primeros casos son del enunciado; los dos últimos son propios. Los valores de **Obtenido** salieron de ejecutar la función con cada entrada.

| # | Entrada | Resultado esperado | Resultado obtenido |
| --- | --- | --- | --- |
| 1 | `mes = 2`, `anio = 2024` | `29` | `29` ✓ |
| 2 | `mes = 2`, `anio = 1900` | `28` | `28` ✓ |
| 3 | `mes = 2`, `anio = 2000` | `29` | `29` ✓ |
| 4 | `mes = 11`, `anio = 2026` | `30` | `30` ✓ |
| 5 | `mes = 13`, `anio = 2026` | `Entrada inválida: el mes debe estar entre 1 y 12.` | `Entrada inválida: el mes debe estar entre 1 y 12` ✓ (sin punto final) |
| 6 | `mes = "abc"`, `anio = 2026` | `Entrada inválida: el mes debe ser un número.` | `Entrada inválida: debe ingresar el mes como número` ✓ (otro texto) |
| 7 | `mes = 1`, `anio = 2026` | `31` | `31` ✓ |
| 8 | `mes = 2`, `anio = 0` | `Entrada inválida: el año debe ser un entero positivo.` | `29` ✗ (no hay validación del año) |

### Diferencias respecto del enunciado

- No se usa `Number.isNaN`: el `default` distingue el tipo con `typeof(mes) === "string"`.
- No hay validación del año; por eso `anio = 0` se trata como bisiesto por la regla `% 400 === 0`.
- Los mensajes de error no llevan punto final y el del mes no numérico tiene otra redacción.

## Complejidad

- **Temporal: O(1).** La conversión, la expresión bisiesta (tres módulos como máximo) y el `switch` hacen un número fijo de operaciones, independiente de los valores de entrada.
- **Espacial: O(1).** Se usan dos parámetros, el resultado booleano de `esBisiesto` y el valor devuelto; no hay arreglos ni objetos.
