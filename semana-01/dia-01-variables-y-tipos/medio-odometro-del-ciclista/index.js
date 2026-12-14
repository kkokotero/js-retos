const Millas = 0.621371;
const Sixty = 60;

/**
 *
 * @param {number} km
 * @returns {number}
 */
function kilometroAMilla(km) {
  return Number((km * Millas).toFixed(2));
}

/**
 *
 * @param {number} min
 * @returns {string}
 */
function minutosTotales(min) {
  const hora = Math.floor(min / Sixty);
  const minutos = min % Sixty;

  return `${hora} h ${minutos} min`;
}

/**
 *
 * @param {number} km
 * @param {number} min
 * @returns {number}
 */
function calcularVelocidad(km, min) {
  return Number((km / (min / Sixty)).toFixed(1));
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
console.log(resumen(15, 90));
console.log(resumen(7.3, 35));
