const prompt=require('promt-sync')();

const nombre=prompt("por favor ingrese su nombre: ")
const apellido=prompt("por favor ingrese su apellido: ")
let direccion=prompt("por facvor ingrese su direccion: ")
let telefono=prompt("por facvor ingrese su telefono: ")

console.log("tus datos son: ")
console.log("nombre: "+nombre+" "+"apellido"+apellido)
console.log("direccion: "+direccion)
console.log("telefono: "+telefono)
