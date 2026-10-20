// Seleccionamos los elementos del DOM
const modal = document.querySelector("#modalTarea");
const btnAbrirFormTareas = document.querySelector("#btnAbrirFormTareas");
const form = document.querySelector(".formularioCrearTareas");
const btnCancelar = document.querySelector("#btnCancelar");
const contenedorTareas = document.querySelector(".contenedor-tareas");

// Elementos de la barra de progreso
const textoPorcentaje = document.querySelector(".progresoTareas h2 span");
const barFill = document.querySelector(".barFill");

// Clave para el localStorage
const STORAGE_KEY = "tareasLifeOS";

// Función auxiliar para obtener datos de prioridad
function obtenerTextoPrioridad(valor) {
  switch (valor) {
    case "1":
      return { texto: "Alta", id: "prioridadAlta" };
    case "2":
      return { texto: "Media", id: "prioridadMedia" };
    case "3":
      return { texto: "Baja", id: "prioridadBaja" };
    default:
      return { texto: "Baja", id: "prioridadBaja" };
  }
}

// Función para actualizar el texto y el ancho de la barra de progreso
function actualizarBarraProgreso(tareas) {
  if (!textoPorcentaje || !barFill) {
    return;
  }

  const total = tareas.length;
  if (total === 0) {
    textoPorcentaje.textContent = "0";
    barFill.style.width = "0%";
    return;
  }

  const completadas = tareas.filter((t) => t.completada).length;
  const porcentaje = Math.round((completadas / total) * 100);

  // Actualizamos el número en el h2 y el ancho de la barra verde/morada
  textoPorcentaje.textContent = porcentaje;
  barFill.style.width = `${porcentaje}%`;
}

// Función para cambiar el estado de completado al pulsar el checkbox
function cambiarEstadoTarea(index) {
  const tareas = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  if (tareas[index]) {
    tareas[index].completada = !tareas[index].completada;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
    cargarYRenderizarTareas();
  }
}

// Función para pintar las tareas en el HTML respetando la estructura original
function cargarYRenderizarTareas() {
  const tareas = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  // Actualiza la barra de progreso
  actualizarBarraProgreso(tareas);

  // Limpia el contenedor antes de renderizar para evitar duplicados
  contenedorTareas.innerHTML = "";

  tareas.forEach((tarea, index) => {
    const prioridadInfo = obtenerTextoPrioridad(tarea.prioridad);

    const divTarea = document.createElement("div");
    divTarea.classList.add("tarea");

    divTarea.innerHTML = `
            <div class="tarea-header">
            <h3 class="titulo-tarea ${tarea.completada ? 'tarea-completada' : ''}">
                ${tarea.nombre}
            </h3>
            <label class="checkbox-container">
                <input type="checkbox" class="chk-completada" data-index="${index}" ${tarea.completada ? "checked" : ""}>
                Completada
            </label>
        </div>
        <p>Fecha de vencimiento: ${tarea.fecha}</p>
        <p>Prioridad: <span id="${prioridadInfo.id}">${prioridadInfo.texto}</span></p>
        <p>Descripción: ${tarea.descripcion}</p>
        <div class="botones">
            <button class="botonEditar">Editar</button>
            <button class="botonElimnar">Eliminar</button>
        </div>
        `;

    contenedorTareas.appendChild(divTarea);
  });

  document.querySelectorAll(".chk-completada").forEach((chk) => {
    chk.addEventListener("change", (e) => {
      const idx = e.target.getAttribute("data-index");
      cambiarEstadoTarea(idx);
    });
  });
}

// Carga inicial
cargarYRenderizarTareas();

// Modal: Abrir y Cerrar
btnAbrirFormTareas.addEventListener("click", () => modal.showModal());
btnCancelar.addEventListener("click", () => {
  modal.close();
  form.reset();
});

// Guardar nueva tarea
form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    alert("Por favor, rellena todos los campos obligatorios correctamente.");
    return;
  }

  const datos = new FormData(form);

  const nuevaTarea = {
    nombre: datos.get("nombre").trim(),
    fecha: datos.get("fecha").trim(),
    prioridad: datos.get("prioridad"),
    descripcion: datos.get("descripcion").trim(),
    completada: false,
  };

  const tareas = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  tareas.push(nuevaTarea);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));

  cargarYRenderizarTareas();
  modal.close();
  form.reset();
});
