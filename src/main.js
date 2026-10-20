// Seleccionamos los elementos actualizados según tu HTML
const modal = document.querySelector("#modalTarea");
const btnAbrirFormTareas = document.querySelector("#btnAbrirFormTareas");
const form = document.querySelector(".formularioCrearTareas");
const btnCancelar = document.querySelector("#btnCancelar");

// 1. Abrir el modal al hacer clic en el botón de prueba
btnAbrirFormTareas.addEventListener("click", () => {
    modal.showModal();
});

// 2. Cerrar el modal al hacer clic en el botón cancelar
btnCancelar.addEventListener("click", () => {
    modal.close();
    form.reset(); // Limpia los campos por si habías escrito algo
});

// 3. Procesar el formulario al enviarlo
form.addEventListener("submit", (event) => {
    // Evitamos que la página se recargue
    event.preventDefault();

    // Capturamos los datos del formulario automáticamente con FormData
    const datos = new FormData(form);

    // Creamos el objeto tarea usando los 'name' de tus inputs
    const tarea = {
        nombre: datos.get("nombre").trim(),
        fecha: datos.get("fecha").trim(),
        prioridad: datos.get("prioridad"),
        descripcion: datos.get("descripcion").trim()
    };

    // Mostramos el resultado en la consola (puedes cambiar esto luego para pintarlo en pantalla)
    console.log("Nueva tarea creada en LifeOS:", tarea);

    // Cerramos el modal y limpiamos los campos del formulario
    modal.close();
    form.reset();
});