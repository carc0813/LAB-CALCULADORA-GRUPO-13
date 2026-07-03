const prompt = require("prompt-sync")();

// let numero1 = Number(prompt("Ingrese el Primer numero: "));
// let operacion = prompt("Ingrese la operacion  (+, -, *, /) :  ");
// let numero2 = Number(prompt("Ingrese el Segundo numero: "));
let resultado;


// if (operacion === "+") {
//   resultado = numero1 + numero2;
// } else if (operacion === "-") {
//   resultado = numero1 - numero2;
// } else if (operacion === "*") {
//   resultado = numero1 * numero2;
// } else if (operacion === "/") {
//   resultado = numero1 / numero2;
// } else {
//   resultado = "Operacion no Valida";
// }

// console.log("El ResulTado es :" + resultado);

//parte 3//parte 4 y parte 5 completas



let activo = true;
let contador = 0; // Cuenta cuántas operaciones se realizan

while (activo) {

    let numero1 = Number(prompt("Ingrese el primer número: "));
    let operacion = prompt("Ingrese la operación (+, -, *, /): ");
    let numero2 = Number(prompt("Ingrese el segundo número: "));
    let resultado;
  // Validar que los datos ingresados sean números
    if (isNaN(numero1) || isNaN(numero2)) {
        console.log("Error: Debe ingresar únicamente números.");
    } else {

        if (operacion === "+") {
            resultado = numero1 + numero2;

        } else if (operacion === "-") {
            resultado = numero1 - numero2;

        } else if (operacion === "*") {
            resultado = numero1 * numero2;

        } else if (operacion === "/") {

            // Validar división entre cero
            if (numero2 === 0) {
                resultado = "Error: No se puede dividir entre cero.";
            } else {
                resultado = numero1 / numero2;
            }

        } else {
            resultado = "Operación no válida.";
        }

        console.log("El resultado es: " + resultado);

        // Aumenta el contador de operaciones
        contador++;
    }

    let respuesta = prompt("¿Desea realizar otra operación? (si/no): ");

    if (respuesta.toLowerCase() === "no") {
        activo = false;
    }
}

console.log("Gracias por usar el Mini Cajero.");
console.log("Total de operaciones realizadas: " + contador);