function esBisiesto(anio) {
    const esBisiesto =
        (anio % 4 === 0 && anio % 100 !== 0) || anio % 400 === 0 ? true : false;
    return esBisiesto;
}

function diasDelMes(mes,anio){
    switch (Number(mes)) {
        case 1:
        case 3:
        case 5:
        case 7:
        case 8:
        case 10:
        case 12:
            return 31
        case 4:
        case 6:
        case 9:
        case 11:
            return 30
        case 2: 
            if (esBisiesto(anio)) return 29
            return 28
        default:
            if ((typeof(mes))==="string") return "Entrada inválida: debe ingresar el mes como número"
            return "Entrada inválida: el mes debe estar entre 1 y 12"
    }
}
console.log(diasDelMes(2, 2024));
