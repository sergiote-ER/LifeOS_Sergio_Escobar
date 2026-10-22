const modal = document.querySelector("#modalTarea");
const btnAbrirFormTareas = document.querySelector("#btnAbrirFormTareas");
const form = document.querySelector(".formularioCrearTareas");
const btnCancelar = document.querySelector("#btnCancelar");

const contenedorTareas = document.querySelector(".contenedor-tareas");

const textoPorcentaje = document.querySelector(".progresoTareas h2 span");
const barFill = document.querySelector(".barFill");

const STORAGE_KEY = "tareasLifeOS";

// Función simple para leer las tareas de localStorage usando un if else
const obtenerTareas = () => {
  const datosGuardados = localStorage.getItem(STORAGE_KEY);
  if (datosGuardados) {
    return JSON.parse(datosGuardados);
  } else {
    return [];
  }
};

const borrarTareas = (id) => {
  const tareas = obtenerTareas();
  tareas.splice(id, 1);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
};

// Función para asignar la prioridad para luego renderizarla bien con los colores y eso
const obtenerTextoPrioridad = (valor) => {
  if (valor === "1") {
    return { texto: "Alta", id: "prioridadAlta" };
  } else if (valor === "2") {
    return { texto: "Media", id: "prioridadMedia" };
  } else {
    return { texto: "Baja", id: "prioridadBaja" };
  }
};

// Actualizar la barra de progreso
const actualizarBarraProgreso = (tareas) => {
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

  textoPorcentaje.textContent = porcentaje;
  barFill.style.width = `${porcentaje}%`;
};

// Pintar las tareas en pantalla
const cargarYRenderizarTareas = () => {
  const tareas = obtenerTareas();
  actualizarBarraProgreso(tareas);
  contenedorTareas.innerHTML = "";

  tareas.forEach((tarea, index) => {
    const prioridadInfo = obtenerTextoPrioridad(tarea.prioridad);
    const divTarea = document.createElement("div");
    divTarea.classList.add("tarea");

    divTarea.innerHTML = `
        <div class="tarea-header">
            <h3 class="titulo-tarea ${tarea.completada ? "tarea-completada" : ""}">
                ${tarea.nombre}
            </h3>
            <label class="checkbox-container">
                <input type="checkbox" class="chk-completada" data-id="${index}" ${tarea.completada ? "checked" : ""}>
                Completada
            </label>
        </div>
        <p>Fecha de vencimiento: ${tarea.fecha}</p>
        <p>Prioridad: <span id="${prioridadInfo.id}">${prioridadInfo.texto}</span></p>
        <p>Descripción: ${tarea.descripcion}</p>
        <div class="botones">
            <button class="botonEditar" data-id="${index}">Editar</button>
            <button class="botonEliminar" data-id="${index}">Eliminar</button>
        </div>
    `;

    contenedorTareas.appendChild(divTarea);
  });

  // Evento del Checkbox
  document.querySelectorAll(".chk-completada").forEach((check) => {
    check.addEventListener("change", (e) => {
      const idx = e.target.getAttribute("data-id");
      const tareasActuales = obtenerTareas();
      tareasActuales[idx].completada = !tareasActuales[idx].completada;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tareasActuales));
      cargarYRenderizarTareas();
    });
  });
};

// Cargar la tarea en el formulario para editar
const cargarTareaEnFormulario = (index) => {
  const tareas = obtenerTareas();
  const tarea = tareas[index];

  document.querySelector("#idTarea").value = index;
  document.querySelector("#nombre").value = tarea.nombre;
  document.querySelector("#fecha").value = tarea.fecha;
  document.querySelector("#prioridad").value = tarea.prioridad;
  document.querySelector("#descripcion").value = tarea.descripcion;

  modal.showModal();
};

// Carga inicial para ver de primeras
cargarYRenderizarTareas();

// Abrir modal para CREAR nueva tarea
btnAbrirFormTareas.addEventListener("click", () => {
  form.reset();
  document.querySelector("#idTarea").value = "";
  modal.showModal();
});

// Cerrar modal
btnCancelar.addEventListener("click", () => {
  modal.close();
  form.reset();
});

contenedorTareas.addEventListener("click", (e) => {
  const id = e.target.getAttribute("data-id");

  // Si hacen clic en el botón de Editar
  if (e.target.classList.contains("botonEditar")) {
    cargarTareaEnFormulario(id);
  }

  if (e.target.classList.contains("botonEliminar")) {
    const confirmar = confirm(
      "¿Estás seguro de que deseas eliminar esta tarea?",
    );
    if (confirmar) {
      borrarTareas(id);
      cargarYRenderizarTareas();
    }
  }
});

// Guardar (crear o editar)
form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const tareas = obtenerTareas();
  const id = document.querySelector("#idTarea").value;

  const datosTarea = {
    nombre: document.querySelector("#nombre").value.trim(),
    fecha: document.querySelector("#fecha").value.trim(),
    prioridad: document.querySelector("#prioridad").value,
    descripcion: document.querySelector("#descripcion").value.trim(),
    completada: id !== "" ? tareas[id].completada : false,
  };

  if (id !== "") {
    tareas[id] = datosTarea;
  } else {
    tareas.push(datosTarea);
  }

  localStorage.setItem(STORAGE_KEY, JSON.stringify(tareas));
  cargarYRenderizarTareas();
  modal.close();
  form.reset();
});
