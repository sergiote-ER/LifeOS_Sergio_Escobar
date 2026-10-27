// He centralizado la selección de todos los elementos del DOM aquí al inicio utilizando camelCase
// en todo porque se supone que todo se escribe con camelCase, si no, pues, creía que sí
const modalTarea = document.querySelector("#modalTarea");
const modalGastos = document.querySelector("#modalGastos");
const modalPlanes = document.querySelector("#modalPlanes");
const btnAbrirFormTareas = document.querySelector("#btnAbrirFormTareas");
const btnAbrirFormGastos = document.querySelector("#btnAbrirFormGastos");
const btnAbrirFormPlanes = document.querySelector("#btnAbrirFormPlanes");
const formTareas = document.querySelector(".formularioCrearTareas");
const formGastos = document.querySelector(".formularioCrearGastos");
const formPlanes = document.querySelector(".formularioCrearPlanes");

const btnCancelarTarea = document.querySelector("#btnCancelar");
const btnCancelarGasto = document.querySelector("#btnCancelarGasto");
const btnCancelarPlan = document.querySelector("#btnCancelarPlan");

const contenedorTareas = document.querySelector(".contenedorTareas");
const contenedorGastos = document.querySelector(".contenedorGastos");
const contenedorPlanes = document.querySelector(".contenedorPlanes");

const textoTotalPlanes = document.querySelector(".progresoTareas h2 span");
const textoTotalGastos = document.querySelector(".progresoTareas h2 span");
const textoPorcentaje = document.querySelector(".progresoTareas h2 span");
const barFill = document.querySelector(".barFill");

const claveAlmacenamientoLocalTareas = "tareasLifeOS";
const claveAlmacenamientoLocalGastos = "gastosLifeOS";
const claveAlmacenamientoLocalPlanes = "planesLifeOS";

const contenedorPlanesHome = document.querySelector(".contenedorPlanesHome");
const contenedorGastosHome = document.querySelector(".contenedorGastosHome");
const contenedorTareasHome = document.querySelector(".contenedorTareasHome");

// Tuve que añadir un if else en todo para que si no existe, no intenta hacer la función,
// porque me rompía todo al estar en distintos html y no funcionaba nada porque se rompía en todas partes
// al no haber ciertos contenedores o elementos varios

// La lógica de las tareas, gastos y plane sestá hecha de la misma manera exactamente,
// no hay ninguna diferencia en el código, solo en la estructura de datos
// así que solo pongo los comentarios una vez.

/* Lógica de las tareas */

// Función simple para leer las tareas de localStorage usando un if else
const obtenerTareas = () => {
  const datosGuardados = localStorage.getItem(claveAlmacenamientoLocalTareas);
  if (datosGuardados) {
    return JSON.parse(datosGuardados);
  } else {
    return [];
  }
};

const borrarTareas = (id) => {
  const tareas = obtenerTareas();
  tareas.splice(id, 1);
  localStorage.setItem(claveAlmacenamientoLocalTareas, JSON.stringify(tareas));
};

// Función para asignar la prioridad para luego renderizarla bien con los colores y eso
// He implementado esto para asociar de manera limpia un texto descriptivo y un
// identificador CSS específico para cada nivel de prioridad para después darle los colores de acuerdo
// a su respectiva clase.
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
// He usado matemáticas básicas con arrays
// para reflejar de forma dinámica cuantas tareas están completadas.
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
// Lo he hecho con `` para poner dentro el html y añadir las clases de manera directa
// para luego en el css darle los estilos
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
        <div class="tareaHeader">
            <h3 class="tituloTarea ${tarea.completada ? "tareaCompletada" : ""}">
                ${tarea.nombre}
            </h3>
            <label class="checkboxContainer">
                <input type="checkbox" class="chkCompletada" data-id="${index}" ${tarea.completada ? "checked" : ""}>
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

  // Evento del Checkbox para detectar cuando se haga click en el checkbox y esté o no completada para
  // actualizar el localStorage
  document.querySelectorAll(".chkCompletada").forEach((check) => {
    check.addEventListener("change", (e) => {
      const idx = e.target.getAttribute("data-id");
      const tareasActuales = obtenerTareas();
      tareasActuales[idx].completada = !tareasActuales[idx].completada;
      localStorage.setItem(
        claveAlmacenamientoLocalTareas,
        JSON.stringify(tareasActuales),
      );
      cargarYRenderizarTareas();
    });
  });
};

// Cargar la tarea en el formulario para editar
// He utilizado el atributo "value" en un input oculto para saber el id exacto de la tarea
// Si el inout está vacío, añade una nueva con un .push
// Si tiene un valor, edita y sobreescribe ese elemento en concreto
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
    // He utilizado atributos de datos ("data-id") para vincular cada evento de la interfaz
    // directamente con el índice correspondiente en la estructura de datos.
    if (e.target.classList.contains("botonEditar")) {
      cargarTareaEnFormulario(id);
    }
    // Lo mismo con el botón de eliminar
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
      claveAlmacenamientoLocalTareas,
      JSON.stringify(tareas),
    );
    cargarYRenderizarTareas();
    modalTarea.close();
    formTareas.reset();
  });
}

/* Lógica de los gastos */

const obtenerGastos = () => {
  const datosGuardados = localStorage.getItem(claveAlmacenamientoLocalGastos);
  if (datosGuardados) {
    return JSON.parse(datosGuardados);
  } else {
    return [];
  }
};

const actualizarTotalGastos = (gastos) => {
  if (!textoTotalGastos) return;

  // Muestra formato con 2 decimales.
  // He empleado el método "toFixed(2)" para mostrar 2 decimales.
  let total = 0;
  gastos.forEach((gasto) => {
    total += parseFloat(gasto.cantidad);
  });

  textoTotalGastos.textContent = total.toFixed(2);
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
  localStorage.setItem(claveAlmacenamientoLocalGastos, JSON.stringify(gastos));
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
      claveAlmacenamientoLocalGastos,
      JSON.stringify(gastos),
    );
    cargarYRenderizarGastos();
    modalGastos.close();
    formGastos.reset();
  });
}

/* Lógica de los planes */

const obtenerPlanes = () => {
  const datosGuardados = localStorage.getItem(claveAlmacenamientoLocalPlanes);
  if (datosGuardados) {
    return JSON.parse(datosGuardados);
  } else {
    return [];
  }
};

const actualizarTotalPlanes = (planes) => {
  if (!textoTotalPlanes) return;

  // Muestro el número total de planes en lugar de sumar cantidades
  // He empleado la propiedad ".length" del array para calcular de forma directa los elementos totales
  textoTotalPlanes.textContent = planes.length;
};

const cargarYRenderizarPlanes = () => {
  if (!contenedorPlanes) {
    return;
  }
  const planes = obtenerPlanes();
  actualizarTotalPlanes(planes);
  contenedorPlanes.innerHTML = "";

  planes.forEach((plan, index) => {
    const divPlan = document.createElement("div");
    divPlan.classList.add("plan");

    divPlan.innerHTML = `
        <div class="planHeader">
            <h3 class="planTitulo">${plan.nombre}</h3>
        </div>
        <p>Fecha: ${plan.fecha}</p>
        <div class="botones">
            <button class="botonEditarPlan" data-id="${index}">Editar</button>
            <button class="botonEliminarPlan" data-id="${index}">Eliminar</button>
        </div>
    `;

    contenedorPlanes.appendChild(divPlan);
  });
};

const cargarPlanEnFormulario = (index) => {
  const planes = obtenerPlanes();
  const plan = planes[index];

  document.querySelector("#idPlan").value = index;
  document.querySelector("#nombrePlan").value = plan.nombre;
  document.querySelector("#fechaPlan").value = plan.fecha;

  modalPlanes.showModal();
};

const borrarPlan = (index) => {
  const planes = obtenerPlanes();
  planes.splice(index, 1);
  localStorage.setItem(claveAlmacenamientoLocalPlanes, JSON.stringify(planes));
};

if (contenedorPlanes) {
  cargarYRenderizarPlanes();
}

// Abrir modal para CREAR
if (btnAbrirFormPlanes) {
  btnAbrirFormPlanes.addEventListener("click", () => {
    formPlanes.reset();
    document.querySelector("#idPlan").value = "";
    modalPlanes.showModal();
  });
}

// Cerrar modal
if (btnCancelarPlan) {
  btnCancelarPlan.addEventListener("click", () => {
    modalPlanes.close();
    formPlanes.reset();
  });
}

if (contenedorPlanes) {
  contenedorPlanes.addEventListener("click", (e) => {
    const id = e.target.getAttribute("data-id");

    if (e.target.classList.contains("botonEditarPlan")) {
      cargarPlanEnFormulario(id);
    }

    if (e.target.classList.contains("botonEliminarPlan")) {
      const confirmar = confirm(
        "¿Estás seguro de que deseas eliminar este plan?",
      );
      if (confirmar) {
        borrarPlan(id);
        cargarYRenderizarPlanes();
      }
    }
  });
}

if (formPlanes) {
  formPlanes.addEventListener("submit", (event) => {
    event.preventDefault();

    const planes = obtenerPlanes();
    const id = document.querySelector("#idPlan").value;

    const datosPlan = {
      nombre: document.querySelector("#nombrePlan").value.trim(),
      fecha: document.querySelector("#fechaPlan").value.trim(),
    };

    if (id !== "") {
      planes[id] = datosPlan;
    } else {
      planes.push(datosPlan);
    }

    localStorage.setItem(
      claveAlmacenamientoLocalPlanes,
      JSON.stringify(planes),
    );
    cargarYRenderizarPlanes();
    modalPlanes.close();
    formPlanes.reset();
  });
}

// Uso el reverse() para invertir el orden de las cosas y poner primero las mas recientes
//  y slice() para mostrar solo hasta cierto número de cosas, cambia según necesidad
const cargarHome = () => {
  if (contenedorPlanesHome) {
    const planes = obtenerPlanes();
    const tituloPlanes = contenedorPlanesHome.querySelector("h2");
    contenedorPlanesHome.innerHTML = "";
    if (tituloPlanes) contenedorPlanesHome.appendChild(tituloPlanes);
    // Uso reverse() para mostrar los planes mas recientes primero
    planes
      .reverse()
      .slice(0, 6)
      .forEach((plan) => {
        const div = document.createElement("div");
        div.classList.add("planHome");
        div.innerHTML = `<span>${plan.nombre}</span> <span>Fecha: ${plan.fecha}</span>`;
        contenedorPlanesHome.appendChild(div);
      });
  }

  if (contenedorGastosHome) {
    const gastos = obtenerGastos();
    const tituloGastos = contenedorGastosHome.querySelector("h2");
    contenedorGastosHome.innerHTML = "";
    if (tituloGastos) contenedorGastosHome.appendChild(tituloGastos);
    // Uso reverse() para mostrar los gastos mas recientes primero
    gastos
      .reverse()
      .slice(0, 5)
      .forEach((gasto) => {
        const div = document.createElement("div");
        div.classList.add("gastoHome");
        div.innerHTML = `<span>${gasto.nombre}</span> <span>${parseFloat(gasto.cantidad).toFixed(2)} €</span>`;
        contenedorGastosHome.appendChild(div);
      });
  }

  if (contenedorTareasHome) {
    const tareas = obtenerTareas();
    const tituloTareas = contenedorTareasHome.querySelector("h2");
    contenedorTareasHome.innerHTML = "";
    if (tituloTareas) contenedorTareasHome.appendChild(tituloTareas);
    // Uso reverse() para mostrar las tareas mas recientes primero
    tareas
      .reverse()
      .slice(0, 6)
      .forEach((tarea) => {
        const prioridadInfo = obtenerTextoPrioridad(tarea.prioridad);
        const div = document.createElement("div");
        div.classList.add("tareaHome");
        div.innerHTML = `
        <div class="tareaHomeHeader">
            <h3 class="tituloTarea ${tarea.completada ? "tareaCompletada" : ""}">${tarea.nombre}</h3>
            <span><strong>Fecha vencimiento:</strong> ${tarea.fecha}</span>
        </div>
        <div class="tareaHomeFooter">
            <span><strong>Descripción:</strong> ${tarea.descripcion}</span>
            <span>Prioridad: <span id="${prioridadInfo.id}">${prioridadInfo.texto}</span></span>
        </div>
      `;
        contenedorTareasHome.appendChild(div);
      });
  }
};

cargarHome();
