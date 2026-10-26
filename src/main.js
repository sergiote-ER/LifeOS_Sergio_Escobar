const modalTarea = document.querySelector("#modalTarea");
const modalGastos = document.querySelector("#modalGastos");
const btnAbrirFormTareas = document.querySelector("#btnAbrirFormTareas");
const btnAbrirFormGastos = document.querySelector("#btnAbrirFormGastos");
const formTareas = document.querySelector(".formularioCrearTareas");
const formGastos = document.querySelector(".formularioCrearGastos");

const btnCancelarTarea = document.querySelector("#btnCancelar");
const btnCancelarGasto = document.querySelector("#btnCancelarGasto");

const contenedorTareas = document.querySelector(".contenedor-tareas");
const contenedorGastos = document.querySelector(".contenedor-gastos");

const textoTotalGastos = document.querySelector(".progresoTareas h2 span");
const textoPorcentaje = document.querySelector(".progresoTareas h2 span");
const barFill = document.querySelector(".barFill");

const CLAVE_ALMACENAMIENTO_LOCAL_TAREAS = "tareasLifeOS";
const CLAVE_ALMACENAMIENTO_LOCAL_GASTOS = "gastosLifeOS";

// Tuve que añadir un if else en todo para que si no existe, no intente hacer la función, porque me rompía todo al estar en distintos html y no funcionaba nada porque se rompía en todas partes

/* Lógica de las tareas */

// Función simple para leer las tareas de localStorage usando un if else
const obtenerTareas = () => {
  const datosGuardados = localStorage.getItem(
    CLAVE_ALMACENAMIENTO_LOCAL_TAREAS,
  );
  if (datosGuardados) {
    return JSON.parse(datosGuardados);
  } else {
    return [];
  }
};

const borrarTareas = (id) => {
  const tareas = obtenerTareas();
  tareas.splice(id, 1);
  localStorage.setItem(
    CLAVE_ALMACENAMIENTO_LOCAL_TAREAS,
    JSON.stringify(tareas),
  );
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
  if (!contenedorTareas) {
    return;
  }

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
      localStorage.setItem(
        CLAVE_ALMACENAMIENTO_LOCAL_TAREAS,
        JSON.stringify(tareasActuales),
      );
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

  modalTarea.showModal();
};

// Inicializar tareas solo si existe el contenedor
if (contenedorTareas) {
  cargarYRenderizarTareas();
}

// Abrir modal para CREAR nueva tarea solo si existe
if (btnAbrirFormTareas) {
  btnAbrirFormTareas.addEventListener("click", () => {
    formTareas.reset();
    document.querySelector("#idTarea").value = "";
    modalTarea.showModal();
  });
}

// Cerrar modal
if (btnCancelarTarea) {
  btnCancelarTarea.addEventListener("click", () => {
    modalTarea.close();
    formTareas.reset();
  });
}

if (contenedorTareas) {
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
}

// Guardar (crear o editar)
if (formTareas) {
  formTareas.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!formTareas.checkValidity()) {
      formTareas.reportValidity();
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

    localStorage.setItem(
      CLAVE_ALMACENAMIENTO_LOCAL_TAREAS,
      JSON.stringify(tareas),
    );
    cargarYRenderizarTareas();
    modalTarea.close();
    formTareas.reset();
  });
}

/* Lógica de los gastos */

const obtenerGastos = () => {
  const datosGuardados = localStorage.getItem(
    CLAVE_ALMACENAMIENTO_LOCAL_GASTOS,
  );
  if (datosGuardados) {
    return JSON.parse(datosGuardados);
  } else {
    return [];
  }
};

const actualizarTotalGastos = (gastos) => {
  if (!textoTotalGastos) return;

  let total = 0;
  gastos.forEach((gasto) => {
    total += parseFloat(gasto.cantidad);
  });

  textoTotalGastos.textContent = total.toFixed(2); // Muestra formato con 2 decimales
};

const cargarYRenderizarGastos = () => {
  if (!contenedorGastos) {
    return;
  }
  const gastos = obtenerGastos();
  actualizarTotalGastos(gastos);
  contenedorGastos.innerHTML = "";

  gastos.forEach((gasto, index) => {
    const divGasto = document.createElement("div");
    divGasto.classList.add("gasto");

    divGasto.innerHTML = `
        <div class="gastoHeader">
            <h3 class="gastoTarea">${gasto.nombre}</h3>
            <span><strong>${parseFloat(gasto.cantidad).toFixed(2)} €</strong></span>
        </div>
        <p>Fecha: ${gasto.fecha}</p>
        <div class="botones">
            <button class="botonEditarGasto" data-id="${index}">Editar</button>
            <button class="botonEliminarGasto" data-id="${index}">Eliminar</button>
        </div>
    `;

    contenedorGastos.appendChild(divGasto);
  });
};

const cargarGastoEnFormulario = (index) => {
  const gastos = obtenerGastos();
  const gasto = gastos[index];

  document.querySelector("#idGasto").value = index;
  document.querySelector("#nombreGasto").value = gasto.nombre;
  document.querySelector("#fechaGasto").value = gasto.fecha;
  document.querySelector("#cantidad").value = gasto.cantidad;

  modalGastos.showModal();
};

const borrarGasto = (index) => {
  const gastos = obtenerGastos();
  gastos.splice(index, 1);
  localStorage.setItem(
    CLAVE_ALMACENAMIENTO_LOCAL_GASTOS,
    JSON.stringify(gastos),
  );
};

if (contenedorGastos) {
  cargarYRenderizarGastos();
}

// Abrir modal para CREAR
if (btnAbrirFormGastos) {
  btnAbrirFormGastos.addEventListener("click", () => {
    formGastos.reset();
    document.querySelector("#idGasto").value = "";
    modalGastos.showModal();
  });
}

// Cerrar modal
if (btnCancelarGasto) {
  btnCancelarGasto.addEventListener("click", () => {
    modalGastos.close();
    formGastos.reset();
  });
}

if (contenedorGastos) {
  contenedorGastos.addEventListener("click", (e) => {
    const id = e.target.getAttribute("data-id");

    if (e.target.classList.contains("botonEditarGasto")) {
      cargarGastoEnFormulario(id);
    }

    if (e.target.classList.contains("botonEliminarGasto")) {
      const confirmar = confirm(
        "¿Estás seguro de que deseas eliminar este gasto?",
      );
      if (confirmar) {
        borrarGasto(id);
        cargarYRenderizarGastos();
      }
    }
  });
}

if (formGastos) {
  formGastos.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!formGastos.checkValidity()) {
      formGastos.reportValidity();
      return;
    }

    const gastos = obtenerGastos();
    const id = document.querySelector("#idGasto").value;

    const datosGasto = {
      nombre: document.querySelector("#nombreGasto").value.trim(),
      fecha: document.querySelector("#fechaGasto").value.trim(),
      cantidad: parseFloat(document.querySelector("#cantidad").value).toFixed(
        2,
      ),
    };

    if (id !== "") {
      gastos[id] = datosGasto;
    } else {
      gastos.push(datosGasto);
    }

    localStorage.setItem(
      CLAVE_ALMACENAMIENTO_LOCAL_GASTOS,
      JSON.stringify(gastos),
    );
    cargarYRenderizarGastos();
    modalGastos.close();
    formGastos.reset();
  });
}
