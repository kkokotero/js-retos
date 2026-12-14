const cienMil = 100_000;
const cincuentaMil = 50_000;
const veinteMil = 20_000;
const diezMil = 10_000;
const cincoMil = 5_000;
const dosMil = 2_000;
const monedaMil = 1_000;

function calcularMonto(monto) {
    let restante = monto
    let totalPiezas=0
    const b100 = Math.floor(restante/cienMil)
    totalPiezas+=b100
    restante %=cienMil
    const b50 = Math.floor(restante/cincuentaMil)
    totalPiezas+=b50
    restante %=cincuentaMil
    const b20 = Math.floor(restante/veinteMil)
    totalPiezas+=b20
    restante %=veinteMil
    const b10 = Math.floor(restante/diezMil)
    totalPiezas+=b10
    restante %=diezMil
    const b5 = Math.floor(restante/cincoMil)
    totalPiezas+=b5
    restante %=cincoMil
    const b2 = Math.floor(restante/dosMil)
    totalPiezas+=b2
    restante %=dosMil
    const m1 = Math.floor(restante/monedaMil)
    totalPiezas+=m1
    return `100.000 x${b100}, 50.000 x${b50}, 20.000 x${b20}, 10.000 x${b10}, 5.000 x${b5}, 2.000 x${b2}, 1.000 x${m1}, total de piezas = ${totalPiezas}`
}


console.log(calcularMonto(187000))
console.log(calcularMonto(9000))
console.log(calcularMonto(0))
console.log(calcularMonto(1000))