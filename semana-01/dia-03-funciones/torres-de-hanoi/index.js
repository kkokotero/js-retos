function crearContador() {
  let contador = 0;

  return {
    incrementar: () => contador++,
    valor: () => contador,
  };
}

function hanoi(n, origen, destino, auxiliar, alMover) {
  if (n === 0) return;

  /*
  Mueve el disco en la posicion n - 1, del origen al auxiliar
  */
  hanoi(n - 1, origen, auxiliar, destino, alMover);


  alMover(n, origen, destino);

  /*
   Mueve el disco en la posicion n - 1, del auxiliar al destino
  */
  hanoi(n - 1, auxiliar, destino, origen, alMover);
}

const n = 20;
const contador = crearContador();

hanoi(n, "A", "C", "B", (disco, origen, destino) => {
  contador.incrementar();

  if (n <= 10) {
    console.log(`El disco ${disco} se movio de ${origen} a ${destino}`);
  }
});

const total = contador.valor();
const esperado = 2 ** n - 1;

console.log("Movimientos totales: ", total);

console.assert(total === esperado, `No coinciden los movimientos esperados (${esperado}) al recibido (${total}).`)
