const esDigito = (caracter) => caracter >= "0" && caracter <= "9";

function valorCaracter(caracter, posicion) {
  if (caracter.toUpperCase() === "X" && posicion === 9) return 10;
  if (esDigito(caracter)) return Number(caracter);
  return null;
}

function esIsbn10Valido(isbn) {
  if (isbn.length !== 10) return false;

  let suma = 0;

  for (let i = 0; i < isbn.length; i++) {
    const valor = valorCaracter(isbn[i], i);
    if (valor === null) return false;
    suma += valor * (10 - i);
  }

  return suma % 11 === 0;
}

console.assert(esIsbn10Valido("0306406152") === true, "ISBN invalido: 0306406152");
console.assert(esIsbn10Valido("123456789X") === true, "ISBN invalido: 123456789X");
console.assert(esIsbn10Valido("0306406153") === true, "ISBN invalido: 0306406153");
console.assert(esIsbn10Valido("12345") === true, "ISBN invalido: 12345");
console.assert(esIsbn10Valido("X123456789") === true, "ISBN invalido: X123456789");

console.assert(esIsbn10Valido("0000000000") === true, "ISBN invalido: 0000000000");
console.assert(esIsbn10Valido("123456789H") === true, "ISBN invalido: 123456789H");
