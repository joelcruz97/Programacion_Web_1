type Identificador = string | number;

interface Usuario {
  id: Identificador;
  nombre: string;
  edad: number;
  fechaNacimiento?: string;
}
function obtenerUbicacion(): [number, number] {
  return [14.096746, -87.345687];
}
const usuario: Usuario = {
  id: 1,
  nombre: "Joel",
  edad: 29,
  fechaNacimiento: "1997-02-08",
};
console.log(`El usuario ${usuario.nombre} tiene ${usuario.edad} años. Su fecha de nacimiento es ${usuario.fechaNacimiento}.`);

const [latitud, longitud] = obtenerUbicacion();
console.log(`Y estas son sus coordenadas ${latitud}, ${longitud}.`);