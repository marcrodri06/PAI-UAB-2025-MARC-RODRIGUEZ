//  Ejercicio 1: Pedir un número al usuario y determinar si es positivo, negativo o cero. 

// let numero = prompt("Numero? ");
// let numeroconvertido = parseFloat(numero);
// if (numeroconvertido < 0) {
//     console.log("Negativo");
// } else if (numeroconvertido > 0) {
//     console.log("Positivo");
// } else {
//     console.log("Cero");
// }


// Ejercicio 2: Pedir al usuario un número entre 1 y 7 y mostrar el día de la semana correspondiente.

// let dianumero=prompt("Día de la semana (1-7)? ");
// let dianumeroConvertido=parseInt(dianumero);

// switch (dianumeroConvertido) {
//     case 1: console.log("Lunes");
//     break;
//     case 2: console.log("Martes");
//     break;
//     case 3: console.log("Miércoles");
//     break;  
//     case 4: console.log("Jueves");
//     break;
//     case 5: console.log("Viernes");
//     break;
//     case 6: console.log("Sábado");
//     break;
//     case 7: console.log("Domingo");
//     break;  
// }

// // Ejercicio 3: Pedir al usuario un número y mostrar todos los números desde 0 hasta ese número.
// let n = prompt("Número? ");
// let nn = parseInt(n);
// for (let i = 0; i <= nn; i++) {
//     console.log(i);
// }

let month = prompt("Més any? (3 lletres) ");
switch (month) {
    case "Gen": console.log("Enero");
        break;          
    case "Feb": console.log("Febrero");
        break;
    case "Mar": console.log("Marzo");
        break;
    case "Abr": console.log("Abril");
        break;  
    case "May": console.log("Mayo");
        break;
    case "Jun": console.log("Junio");
        break;                          
    case "Jul": console.log("Julio");
        break;
    case "Aug": console.log("Agosto");
        break;  
    case "Sep": console.log("Septiembre");
        break;
    case "Oct": console.log("Octubre");
        break;
    case "Nov": console.log("Noviembre");
        break;
    case "Dec": console.log("Diciembre");
        break;
    default: console.log("Número inválido");
        break;
}
