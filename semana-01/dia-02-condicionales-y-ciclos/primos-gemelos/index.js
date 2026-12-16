function esPrimo(n) {
    if (n <= 1) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true
}

function primosGemelos(n) {
    let contador = 0;
    let parejas = ""
    if (n < 2) return "Entrada inválida: N debe ser un entero mayor o igual a 2"
    for (let i = 2; i <= n; i++) {
        if (i>=n) break
        if (esPrimo(i) && esPrimo(i + 2)) {
            contador++;
            parejas += `(${i}, ${i + 2}) `;
        }
    }
    parejas += `Parejas:${contador}`
    return parejas
}


console.log(primosGemelos(10000000));
