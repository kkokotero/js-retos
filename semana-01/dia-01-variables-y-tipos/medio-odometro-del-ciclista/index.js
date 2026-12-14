const MILLAS = 0.621371;
const SIXTY = 60;

/**
 *
 * @param {number} km
 * @returns {number}
 */
function kilometroAMilla(km) {
  return Number((km * MILLAS).toFixed(2));
}

/**
 *
 * @param {number} min
 * @returns {string}
 */
function minutosTotales(min) {
  const hora = Math.floor(min / SIXTY);
  const minutos = min % SIXTY;

  return `${hora} h ${minutos} min`;
}

/**
 *
 * @param {number} km
 * @param {number} min
 * @returns {number}
 */
function calcularVelocidad(km, min) {
  return Number((km / (min / SIXTY)).toFixed(1));
}

/**
 *
 * @param {number} km
 * @param {number} min
 * @returns {string}
 *
 */
function resumen(km, min) {
  return `
    RESUMEN:

    Recorrido: ${km} km (${kilometroAMilla(km)} Millas)
    Duración: ${minutosTotales(min)}
    Velocidad: ${calcularVelocidad(km, min)} km/h
    ---------------------------------------
    `;
}

console.log(resumen(42.5, 125));
console.log(resumen(10, 60));
console.log(resumen(0, 45));
