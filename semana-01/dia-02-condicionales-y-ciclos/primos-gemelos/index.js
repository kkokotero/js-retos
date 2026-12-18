/* function esPrimo(n) {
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
 */



let n = 100;
let contador = 0;
let parejas = "";

if(n<=2){
        console.log("Entrada inválida: N debe ser mayor a 2")
} else {
    for (let i = 2; i < n; i++) {
    let esPrimoI = true;
    let esPrimoSiguiente = true;
    
    for (let j = 2; j <= Math.sqrt(i); j++) {
        if (i % j === 0) esPrimoI = false;
    }

    for (let j = 2; j <= Math.sqrt(i + 2); j++) {

        if ((i + 2) % j === 0) esPrimoSiguiente = false;
    }

    if (esPrimoI && esPrimoSiguiente && (i+2)<=n) {
    contador++;
    parejas += `(${i}, ${i + 2}) `;
    }
}
}



console.log(`Contador: ${contador}`, parejas);