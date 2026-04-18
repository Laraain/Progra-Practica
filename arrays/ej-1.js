/**
 * EJERCICIOS DE ARRAYS
 */

// Ejercicio 1
let frutas = ["manzana", "banana", "pera"];
frutas[1] = "naranja";
console.log("Ejercicio 1 (Frutas):", frutas);

// Ejercicio 2
let arrayNumeros = [1, 2, 3];
arrayNumeros.push(4);
arrayNumeros.pop();
console.log("Ejercicio 2 (Números):", arrayNumeros);

// Ejercicio 3
let animales1 = ["perro", "gato"];
let animales2 = ["loro", "pez"];
let animales = animales1.concat(animales2);
console.log("Ejercicio 3 (Animales):", animales);

// Ejercicio 4
let array = [1, 2, 3, 4, 5];
array.reverse();
console.log("Ejercicio 4 (Invertido):", array);

// Ejercicio 5
let colores = ["rojo", "verde", "azul", "amarillo", "violeta"];
let seleccion = colores.slice(1, 3);
console.log("Ejercicio 5 (Colores slice):", seleccion);

// Ejercicio 6
let edades = [10, 15, 20, 25];
let mayores = edades.map(e => e >= 18);
console.log("Ejercicio 6 (Map edades):", mayores);

// Ejercicio 7
const numeros7 = [2, 4, 6, 8];
console.log("Ejercicio 7 (Dobles con forEach):");
numeros7.forEach(function(num) {
    console.log(num * 2);
});