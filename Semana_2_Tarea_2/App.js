"use strict";
function obtenerUbicacion() {
    return [14.096746, -87.345687];
}
const usuario = {
    id: 1,
    nombre: "Joel",
    edad: 29,
    fechaNacimiento: "1997-02-08",
};
console.log(`El usuario ${usuario.nombre} tiene ${usuario.edad} años. Su fecha de nacimiento es ${usuario.fechaNacimiento}.`);
const [latitud, longitud] = obtenerUbicacion();
console.log(`Y estas son sus coordenadas ${latitud}, ${longitud}.`);
