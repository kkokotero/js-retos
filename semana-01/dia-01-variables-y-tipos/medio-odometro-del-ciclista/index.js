function kilometroAMilla(km) {
  return Number((km * 0.621371).toFixed(2));
}

console.log(kilometroAMilla(69));


function minutosTotales(min){
  return `${Math.floor(min/60)} h ${min%60} min` 
}

console.log(minutosTotales(90));

function calcularVelocidad(km, min){
  return Number((km / (min/60)).toFixed(1))
}

console.log(calcularVelocidad(60, 5));

function resumen(km,min){
  return `
    RESUMEN:

    Recorrido: ${km} km (${kilometroAMilla(km)} Millas)
    Duración: ${minutosTotales(min)}
    Velocidad: ${calcularVelocidad(km,min)} km/h
    ---------------------------------------
    ` 
}

console.log(resumen(0, 45));


