"use strict";
var EstadoTarea;
(function (EstadoTarea) {
    EstadoTarea[EstadoTarea["Pendiente"] = 0] = "Pendiente";
    EstadoTarea[EstadoTarea["En_progreso"] = 1] = "En_progreso";
    EstadoTarea[EstadoTarea["Completada"] = 2] = "Completada";
})(EstadoTarea || (EstadoTarea = {}));
let tareas = [
    {
        id: 1,
        descripcion: "Aprender Typescript",
        estadoTarea: EstadoTarea.Pendiente,
    },
    {
        id: 2,
        descripcion: "Ensayo Programacion",
        estadoTarea: EstadoTarea.En_progreso,
    },
    {
        id: 3,
        descripcion: "Analisis de Arreglos",
        estadoTarea: EstadoTarea.Completada,
    },
    {
        id: 4,
        descripcion: "Principios de programacion",
        estadoTarea: EstadoTarea.Pendiente,
    },
    {
        id: 5,
        descripcion: "Proyecto Fina",
        estadoTarea: EstadoTarea.En_progreso,
    },
];
function filtrarTareaPorEstado(estado) {
    return tareas.filter((tarea) => tarea.estadoTarea === estado);
}
const pendiente = filtrarTareaPorEstado(EstadoTarea.Pendiente);
console.log("Tareas Pendientes:");
pendiente.forEach((tarea) => console.log(`- ${tarea.descripcion}`));
const pendientesCantidad = filtrarTareaPorEstado(EstadoTarea.Pendiente).length;
const enProgresoCantidad = filtrarTareaPorEstado(EstadoTarea.En_progreso).length;
const completadasCantidad = filtrarTareaPorEstado(EstadoTarea.Completada).length;
console.log("\nCantidad de tareas:");
console.log(`Pendientes: ${pendientesCantidad}`);
console.log(`En progreso: ${enProgresoCantidad}`);
console.log(`Completadas: ${completadasCantidad}`);
