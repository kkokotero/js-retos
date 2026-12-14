function kilometroAMilla(km) {
  return Number((km * 0.621371).toFixed(2));
}

console.log(kilometroAMilla(69));


function minutosTotales(minutos){
  return `${Math.floor(minutos/60)} h ${minutos%60} min` 
}

console.log(minutosTotales(90));
