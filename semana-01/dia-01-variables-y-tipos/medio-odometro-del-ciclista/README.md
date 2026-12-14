# Medio · Odómetro del ciclista

> «Cada kilómetro cuenta, pero solo si sabes medirlo.»

## Enunciado resumido

Un club de ciclismo de Medellín registra cada salida con dos datos: los kilómetros recorridos y la duración en minutos. Hay que convertir esos datos numéricos crudos en un resumen legible usando variables, operadores aritméticos y un único template literal.

### Entradas

Dos constantes al inicio de `index.js`:

- `km`: número decimal, `km >= 0`.
- `minutos`: entero, `minutos > 0`.

No se validan: se asume que los datos son correctos.

### Salidas

Un único texto con este formato:

```text
Recorrido: 42.5 km (26.41 mi) | Duración: 2 h 5 min | Velocidad: 20.4 km/h.
```

### Restricciones

- Sin condicionales ni ciclos (se ven en el día 2).
- Solo `let` y `const`; prohibido `var`.
- Sin concatenación con `+` para el resumen: se usa un solo template literal.
- Redondeo a 2 decimales con `Math.round(valor * 100) / 100`.
- Nombres descriptivos en camelCase.

## Análisis: fórmulas como en PSeInt

```text
millas    <- REDONDEAR(km * 0.621371 * 100) / 100
horas     <- TRUNCAR(minutos / 60)
resto     <- minutos MOD 60
horasTotales <- minutos / 60
velocidad <- REDONDEAR((km / horasTotales) * 10) / 10
```

Traducción a JavaScript:

```js
const millas = Math.round(km * 0.621371 * 100) / 100;
const horas = Math.floor(minutos / 60);
const minutosRestantes = minutos % 60;
const horasTotales = minutos / 60;
const velocidadKmH = Math.round((km / horasTotales) * 10) / 10;
```

## Solución explicada paso a paso

1. **Constantes de entrada.** `km` y `minutos` se declaran con `const`, junto con `KM_A_MILLAS = 0.621371`.
2. **Kilómetros a millas.** Se multiplica `km * KM_A_MILLAS`. Para redondear a 2 decimales se escala por 100, se aplica `Math.round` y se divide entre 100.
3. **Minutos a horas y minutos.** `Math.floor(minutos / 60)` da la parte entera de las horas; `minutos % 60` da el residuo (los minutos que sobran).
4. **Velocidad promedio.** Se convierten los minutos a horas con `minutos / 60` y se calcula `km / horasTotales`. Se redondea a 1 decimal con `Math.round(valor * 10) / 10`. Así `10` se imprime como `10` y `20.4` como `20.4`, tal como pide el enunciado.
5. **Salida.** Se arma todo en un solo template literal (comillas invertidas con interpolaciones `${...}`), sin usar `+` entre textos.

### Traza del ejemplo `km = 42.5`, `minutos = 125`

| Paso | Cálculo | Resultado |
| --- | --- | --- |
| 1 | `42.5 * 0.621371` | `26.4082675` |
| 2 | `Math.round(26.4082675 * 100) / 100` | `26.41` |
| 3 | `Math.floor(125 / 60)` | `2` |
| 4 | `125 % 60` | `5` |
| 5 | `125 / 60` | `2.083333…` |
| 6 | `42.5 / 2.083333…` | `20.4` |
| 7 | `Math.round(20.4 * 10) / 10` | `20.4` |
| 8 | Template literal | `Recorrido: 42.5 km (26.41 mi) \| Duración: 2 h 5 min \| Velocidad: 20.4 km/h.` |

## Tabla de pruebas

Los tres primeros casos son del enunciado; los dos últimos son propios.

| # | Entrada | Resultado esperado | Resultado obtenido |
| --- | --- | --- | --- |
| 1 | `km = 42.5`, `minutos = 125` | `Recorrido: 42.5 km (26.41 mi) \| Duración: 2 h 5 min \| Velocidad: 20.4 km/h.` | Pendiente de ejecutar `node index.js` |
| 2 | `km = 10`, `minutos = 60` | `Recorrido: 10 km (6.21 mi) \| Duración: 1 h 0 min \| Velocidad: 10 km/h.` | Pendiente de ejecutar `node index.js` |
| 3 | `km = 0`, `minutos = 45` | `Recorrido: 0 km (0 mi) \| Duración: 0 h 45 min \| Velocidad: 0 km/h.` | Pendiente de ejecutar `node index.js` |
| 4 | `km = 15`, `minutos = 90` | `Recorrido: 15 km (9.32 mi) \| Duración: 1 h 30 min \| Velocidad: 10 km/h.` | Pendiente de ejecutar `node index.js` |
| 5 | `km = 7.3`, `minutos = 35` | `Recorrido: 7.3 km (4.54 mi) \| Duración: 0 h 35 min \| Velocidad: 12.5 km/h.` | Pendiente de ejecutar `node index.js` |

> La columna **Obtenido** se completa al implementar `index.js` y ejecutar cada caso cambiando las dos constantes. Los resultados esperados ya están calculados con las fórmulas anteriores.

## Complejidad

- **Temporal: O(1).** Se ejecuta un número fijo de operaciones aritméticas (multiplicación, división, `Math.round`, `Math.floor`, módulo) y una sola impresión. No hay bucles ni recursión, así que el tiempo no depende del valor de `km` ni de `minutos`.
- **Espacial: O(1).** Se declaran unas pocas constantes (`km`, `minutos`, `KM_A_MILLAS`, `millas`, `horas`, `minutosRestantes`, `horasTotales`, `velocidadKmH`) y un único string de salida. La memoria usada es constante e independiente de las entradas.
