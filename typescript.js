
var nombre = "Amarella";
var edad = 21;
var esEstudiante = true;
console.log(nombre, edad, esEstudiante);

function suma(A, B) {
    return A + B;
}
console.log(suma(1, 2));
function resta(A, B) {
    return A - B;
}
function multiplicar(A, B) {
    return A * B;
}

var numeros = [1, 2, 3, 4, 5];
numeros.forEach(function (num) {
    console.log(num * 2);
});
var persona1 = { nombre: "Clara", edad: 22, esEstudiante: true };
var persona2 = { nombre: "Luis", edad: 30, esEstudiante: false };
var persona3 = { nombre: "Marta", edad: 45, esEstudiante: true };
console.log(persona1, persona2, persona3);

var variable;
variable = "Hola";
console.log(variable);
variable = 1704;
console.log(variable);
var productos = [
    { nombre: "Remera", precio: 7000, enStock: true },
    { nombre: "Pantalón", precio: 20000, enStock: false },
    { nombre: "Top", precio: 5000, enStock: true },
    { nombre: "Campera", precio: 30000, enStock: false },
    { nombre: "Gorra", precio: 5000, enStock: true },
    { nombre: "Cinturón", precio: 4000, enStock: false }
];
function productosEnStock(productos) {
    return productos.filter(function (producto) { return producto.enStock; });
}
console.log(productosEnStock(productos));
function productosSinStock(productos) {
    return productos.filter(function (producto) { return !producto.enStock; });
}
console.log(productosSinStock(productos));
var clientes = [
    { nombre: "Florencia", edad: 28, fueCliente: true, comprasRealizadas: 5 },
    { nombre: "Agustin", edad: 35, fueCliente: false, comprasRealizadas: 0 },
    { nombre: "Laura", edad: 40, fueCliente: true, comprasRealizadas: 10 },
];
function fueronClientes(clientes) {
    return clientes.filter(function (cliente) { return cliente.fueCliente; });
}
function noFueronClientes(clientes) {
    return clientes.filter(function (cliente) { return !cliente.fueCliente; });
}
var catalogo = [
    { nombre: "Ojotas", precio: 50 },
    { nombre: "Zapatos", precio: 25 },
    { nombre: "Botas", precio: 49 },
];
catalogo.forEach(function (prod) {
    console.log("Producto: ".concat(prod.nombre, ", Precio: $").concat(prod.precio));
});

var productosBaratos = catalogo.filter(function (prod) { return prod.precio < 50; });
console.log(productosBaratos);

var catalogoConDescuento = catalogo.map(function (prod) {
    return { nombre: prod.nombre, precio: prod.precio - prod.precio * 0.1 };
});
console.log(catalogoConDescuento);
var usuarios = [
    { id: 1, nombre: "Ines", activo: true },
    { id: 2, nombre: "Sofia", activo: false },
    { id: 3, nombre: "Camila", activo: true },
    { id: 4, nombre: "Valentina", activo: false },
];
var usuarioEncontrado = usuarios.find(function (user) { return user.id === 3; });
console.log(usuarioEncontrado);

var usuariosActivos = usuarios.filter(function (user) { return user.activo; });
console.log(usuariosActivos.length);

usuarios.forEach(function (user) {
    user.activo = false;
});
console.log(usuarios);

catalogo.map(function (prod) {
    var productosFormato = "Producto: ".concat(prod.nombre, ", Precio: $").concat(prod.precio);
    console.log(productosFormato);
});
var users = [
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
function logPerson(user) {
    console.log(" - ".concat(user.name, ", ").concat(user.age));
}
console.log('Users:');
users.forEach(function (unknownUser) { return logPerson(unknownUser); });
var persons = [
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
function logPerson2(user) {
    console.log(" - ".concat(user.name, ", ").concat(user.age));
}
persons.forEach(logPerson2);
