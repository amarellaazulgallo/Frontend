// Typescript playground: https://www.typescriptlang.org/play 
// console.log(): https://developer.mozilla.org/en-US/docs/Web/API/console/log_static 
// forEach: https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach
// filter(): https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/filter 
// map(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map 
// find(): https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find 


// LECTURAS:
// https://www.w3schools.com/typescript/typescript_arrays.php
// https://www.w3schools.com/typescript/typescript_object_types.php
// https://www.w3schools.com/typescript/typescript_aliases_and_interfaces.php
// https://www.w3schools.com/typescript/typescript_union_types.php
// https://www.w3schools.com/typescript/typescript_functions.php


// Más práctica online: https://www.w3schools.com/typescript/exercise.php?filename=exercise_intro1 
// Triple igual en comparaciones: https://developer.mozilla.org/es/docs/Web/JavaScript/Equality_comparisons_and_sameness 


// Ejercicio 1
// Declarar una variable de tipo string llamada "nombre" y asignarle tu nombre.
// Declarar una variable de tipo number llamada "edad" y asignarle tu edad.
// Declarar una variable de tipo boolean llamada "esEstudiante" y asignarle true o false.
// Imprimir en consola el valor de cada variable usando console.log()

let nombre: string = "Amarella";
let edad: number = 21;
let esEstudiante: boolean = true;
console.log (nombre, edad, esEstudiante);

// Ejercicio 2
// Declarar una función que reciba dos números como parámetros y retorne su suma.
// Asegurar que los parámetros y el valor de retorno sean de tipo number.
// Llamar a la función e imprimir el resultado.
// Realizar otra función que reste dos números.
// Realizar otra función que multiplique dos números.

function suma (A:number, B:number): number {
    return A+B;
}
console.log (suma(1,2));
function resta (A: number, B: number): number {
    return A-B;
}
function multiplicar (A: number, B: number): number {
    return A*B;
}

// Ejercicio 3
// Crear un array de números llamado "numeros" y agregar algunos valores.
// Usa un bucle para imprimir cada número multiplicado por 2 (usando forEach())
 
let numeros: number[] = [1, 2, 3, 4, 5];
 numeros.forEach((num) => {
    console.log(num * 2);
 });

// Ejercicio 4
// Declarar una interfaz "Persona" con las propiedades: nombre (string), edad (number), y esEstudiante (boolean).
// Crear tres objetos que sigan la estructura de la interfaz.
// Imprimir en consola.
interface Persona {
    nombre: string;
    edad: number;
    esEstudiante: boolean;
}
let persona1: Persona = {nombre: "Clara", edad: 22, esEstudiante: true};
let persona2: Persona = {nombre: "Luis", edad: 30, esEstudiante: false};
let persona3: Persona = {nombre: "Marta", edad: 45, esEstudiante: true};
console.log(persona1, persona2, persona3);

// Ejercicio 5
// Declara una variable que pueda ser de tipo string o number.
// Asigna un valor string y luego cambia su valor a number.
// Imprimir en consola ambos casos.

let variable: string | number;
variable = "Hola";
console.log(variable);
variable = 1704;
console.log(variable);

// Ejercicio 6
// Definir una interfaz "Producto" con propiedades: nombre (string), precio (number), y enStock (boolean).
// Crear un array de "productos" con seis objetos que sigan la interfaz.
// Crear una función que reciba el array y retorne los productos en stock (sólo en stock). 
// Crear otra función que reciba el array y retorne los productos sin stock (sólo sin stock). 
// Se puede usar método filter() para esto. https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/filter 

interface producto {
    nombre: string;
    precio: number;
    enStock: boolean;
}
let productos: producto []= [
    {nombre: "Remera", precio: 7000, enStock: true},
    {nombre: "Pantalón", precio: 20000, enStock: false},
    {nombre: "Top", precio: 5000, enStock: true},
    {nombre: "Campera", precio: 30000, enStock: false},
    {nombre: "Gorra", precio: 5000, enStock: true},
    {nombre: "Cinturón", precio: 4000, enStock: false}
]
function productosEnStock (productos: producto[]): producto[] {
    return productos.filter(producto => producto.enStock);
}
console.log(productosEnStock(productos));

function productosSinStock (productos: producto[]): producto[] {
    return productos.filter(producto => !producto.enStock);
}
console.log(productosSinStock(productos));

// Ejercicio 7
// Definir una interfaz "Cliente" con 4 propiedades a elección (por ahora solamente tipos string, booleanos y numbers).
// Crear un array de "clientes" con seis objetos que sigan la interfaz.
// Crear una función que reciba el array y retorne los clientes que cumplan una condición (segun el booleano que hayamos creado). 
// Crear otra función que reciba el array y retorne los clientes que cumplan la condición inversa al punto de arriba (mismo booleano que hayamos elegido). 
// Se puede usar método filter() para esto. https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/filter 

interface cliente { 
    nombre: string;
    edad: number;
    fueCliente: boolean;
    comprasRealizadas: number;
}
let clientes: cliente []= [
    {nombre: "Florencia", edad: 28, fueCliente: true, comprasRealizadas: 5},
    {nombre: "Agustin", edad: 35, fueCliente: false, comprasRealizadas: 0},
    {nombre: "Laura", edad: 40, fueCliente: true, comprasRealizadas: 10},
]
function fueronClientes (clientes: cliente[]): cliente[] {
    return clientes.filter(cliente => cliente.fueCliente);
}
function noFueronClientes (clientes: cliente[]): cliente[] {
    return clientes.filter(cliente => !cliente.fueCliente);
}

/*
Ejercicio 8: Catálogo de Productos - forEach
Crear un array llamado catalogo con varios objetos de productos. Cada producto debe tener las propiedades nombre (string) y precio (number).
Usar forEach para imprimir el nombre y el precio de cada producto. https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/forEach*/

interface productos {
    nombre: string;
    precio: number;
}
let catalogo: productos []= [
    {nombre: "Ojotas", precio: 50},
    {nombre: "Zapatos", precio: 25},
    {nombre: "Botas", precio: 49},
]
catalogo.forEach ((prod) => {
    console.log(`Producto: ${prod.nombre}, Precio: $${prod.precio}`);
});

/*Ejercicio 9: Catálogo de Productos - filter
Utilizar filter para crear un nuevo array llamado productosBaratos que solo contenga los productos con precio menor a 50. https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/filter 
Imprimir productosBaratos en la consola.*/

let productosBaratos = catalogo.filter (prod => prod.precio < 50);
console.log (productosBaratos);

/*Ejercicio 10: Actualización de Inventario - map
Utilizar map para crear un nuevo array catalogoConDescuento, donde cada producto tenga un 10% menos de precio. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map 
Imprimir catalogoConDescuento en la consola.*/

let catalogoConDescuento = catalogo.map (prod => {
    return {nombre: prod.nombre, precio: prod.precio - prod.precio * 0.1};
});
console.log (catalogoConDescuento);

/*Ejercicio 11: Búsqueda de Usuario - find
Crear un array llamado usuarios con varios objetos de usuario. Cada usuario debe tener id (number), nombre (string) y activo (boolean).
Usar find para buscar el usuario con el id 3. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/find 
Imprimir en la consola el objeto del usuario encontrado.*/

interface usuario {
    id: number;
    nombre: string;
    activo: boolean;
}
let usuarios: usuario []= [
    {id: 1, nombre: "Ines", activo: true},
    {id: 2, nombre: "Sofia", activo: false},
    {id: 3, nombre: "Camila", activo: true},
    {id: 4, nombre: "Valentina", activo: false},
];
let usuarioEncontrado = usuarios.find (user => user.id === 3);
console.log (usuarioEncontrado);

/*Ejercicio 12: Contador de Usuarios Activos - filter y length
Utilizar filter para crear un nuevo array usuariosActivos que contenga solo los usuarios con activo: true.
Usar la propiedad length para contar cuántos usuarios activos hay y muestra el resultado en la consola. https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/length */

let usuariosActivos = usuarios.filter (user => user.activo);
console.log (usuariosActivos.length);

/*Ejercicio 13: Actualización de Estado de Usuarios
Usando un bucle forEach, cambiar la propiedad activo de cada usuario a false.
Imprimir el array usuarios para verificar que todos los usuarios están inactivos.*/

usuarios.forEach (user => {
    user.activo = false;
});
console.log (usuarios);

/*Ejercicio 14: Formateo de Productos para Mostrar - map
Usar el array catalogo.
Utilizar map para crear un nuevo array productosFormato que contenga el nombre y precio de cada producto como un string en el formato "Producto: [nombre], Precio: $[precio]".
Para esto podemos usar template strings `string text ${expression} string text`: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Template_literals 
Imprimir el array productosFormato en la consola.*/

catalogo.map (prod => {
    let productosFormato = `Producto: ${prod.nombre}, Precio: $${prod.precio}`;
    console.log (productosFormato);
});


/*Ejercicio 15:
Con los datos que tenemos, crear una interfaz "User" y aplicarla, para que el siguiente codigo compile sin errores:*/

interface User {
    name: string;
    age: number;
    occupation: string;
}

const users: unknown[] = [
    {
        name: 'Max Mustermann',
        age: 25,
        occupation: 'Chimney sweep'
    },
    {
        name: 'Kate Müller',
        age: 23,
        occupation: 'Astronaut'
    }
];

function logPerson(user: User) {
    console.log(` - ${user.name}, ${user.age}`);
}

console.log('Users:');
users.forEach(unknownUser => logPerson(unknownUser as User));


/*Ejercicio 16:
Vamos a volver a usar la interfaz User del ejercicio anterior.
Crear una nueva interfaz Admin segun los datos que tenemos.
Corregir el type Person para que acepte dos tipos: User y la nueva interfaz.
Corregir la implementacion para aplicar el type Person para que el siguiente codigo compile sin errores. */

interface Admin {
    name: string;
    age: number;
    role: string;
}
type Person = User | Admin;
const persons: Person[] = [
    {
        name: 'Max Mustermann',
        age: 25,
        occupation: 'Chimney sweep'
    },
    {
        name: 'Jane Doe',
        age: 32,
        role: 'Administrator'
    },
    {
        name: 'Kate Müller',
        age: 23,
        occupation: 'Astronaut'
    },
    {
        name: 'Bruce Willis',
        age: 64,
        role: 'World saver'
    }
];

function logPerson2(user: Person) {
    console.log(` - ${user.name}, ${user.age}`);
}

persons.forEach(logPerson2);



