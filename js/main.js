// GYM MANAGER


// CLASE

class Clase {
    constructor(id, nombre, horario, cupos, profe) {
        this.id = id;
        this.nombre = nombre;
        this.horario = horario;
        this.cupos = cupos;
        this.profe = profe;
    }

    reservarCupo() {
        if (this.cupos > 0) {
            this.cupos--;
            return true;
        } else {
            return false;
        }
    }

    liberarCupo() {
        this.cupos++;
    }
}


// CLASES INICIALES

const bodyCombat =
    new Clase(1, "BodyCombat", "18:00", 20, "Agus");

const bodyPump =
    new Clase(2, "BodyPump", "19:00", 15, "Leo");

const funcional =
    new Clase(3, "Funcional", "20:00", 10, "Paula");

const spinning =
    new Clase(4, "Spinning", "17:00", 12, "Christian");

const yoga =
    new Clase(5, "Yoga", "16:00", 18, "Karina");

const personalizada =
    new Clase(6, "Personalizada", "21:00", 1, "Agus");


const clasesIniciales = [
    bodyCombat,
    bodyPump,
    funcional,
    spinning,
    yoga,
    personalizada
];


// ARRAYS

let clasesDisponibles = [];
let misClases = [];


// ELEMENTOS DEL DOM

const contenedorClases =
    document.getElementById("contenedor-clases");

const contenedorReservas =
    document.getElementById("contenedor-reservas");

const buscador =
    document.getElementById("buscador");

const mensaje =
    document.getElementById("mensaje");

const formularioReserva =
    document.getElementById("form-reserva");

const selectReserva =
    document.getElementById("clase-reserva");

const aptoMedico =
    document.getElementById("apto-medico");

const botonReservar =
    document.getElementById("btn-reservar");

const estadoCarga =
    document.getElementById("estado-carga");

const recordatorio =
    document.getElementById("recordatorio");


// PROMESA - CARGAR DATOS

function obtenerDatos() {

    return new Promise(
        (resolve, reject) => {

            setTimeout(
                () => {

                    try {

                        const clasesGuardadas =
                            JSON.parse(
                                localStorage.getItem(
                                    "clasesDisponibles"
                                )
                            ) ?? clasesIniciales;


                        // DESTRUCTURING

                        const clases =
                            clasesGuardadas.map(
                                ({
                                    id,
                                    nombre,
                                    horario,
                                    cupos,
                                    profe
                                }) =>
                                    new Clase(
                                        id,
                                        nombre,
                                        horario,
                                        cupos,
                                        profe
                                    )
                            );


                        const reservasGuardadas =
                            JSON.parse(
                                localStorage.getItem(
                                    "misClases"
                                )
                            ) ?? [];


                        const reservas =
                            reservasGuardadas
                                .map(
                                    reserva =>
                                        clases.find(
                                            clase =>
                                                clase.id === reserva.id
                                        )
                                )
                                .filter(
                                    clase =>
                                        clase !== undefined
                                );


                        resolve({
                            clases,
                            reservas
                        });

                    } catch (error) {

                        reject(error);
                    }

                },
                1500
            );
        }
    );
}


// ASYNC / AWAIT + TRY CATCH FINALLY

async function iniciarApp() {

    estadoCarga.textContent =
        "Cargando clases...";


    try {

        const {
            clases,
            reservas
        } = await obtenerDatos();


        clasesDisponibles =
            clases;

        misClases =
            reservas;


        renderizarClases(
            clasesDisponibles
        );

        renderizarSelectReserva();

        renderizarReservas();


    } catch (error) {

        mostrarMensaje(
            "No se pudieron cargar los datos. Intentá nuevamente.",
            "error"
        );


    } finally {

        estadoCarga.textContent = "";
    }
}


// SET TIMEOUT - RECORDATORIO

setTimeout(
    () => {

        recordatorio.textContent =
            "Recordá tener el apto médico al día antes de reservar una clase.";

    },
    3000
);


// GUARDAR ESTADO

function guardarEstado() {

    localStorage.setItem(
        "clasesDisponibles",
        JSON.stringify(
            clasesDisponibles
        )
    );


    localStorage.setItem(
        "misClases",
        JSON.stringify(
            misClases
        )
    );
}


// MOSTRAR MENSAJES

function mostrarMensaje(texto, tipo) {

    mensaje.textContent =
        texto;

    mensaje.className =
        "mensaje " + tipo;
}


// RENDERIZAR CLASES

function renderizarClases(lista) {

    contenedorClases.innerHTML = "";


    if (lista.length === 0) {

        contenedorClases.innerHTML =
            "<p>No se encontraron clases.</p>";

    } else {

        lista.forEach(
            clase => {

                const {
                    nombre,
                    horario,
                    cupos,
                    profe
                } = clase;


                // OPERADOR TERNARIO

                let estadoCupo =
                    cupos > 0
                        ? cupos + " cupos disponibles"
                        : "Sin cupos";


                contenedorClases.innerHTML += `
                    <div class="clase">

                        <h3>${nombre}</h3>

                        <p>
                            Horario: ${horario}
                        </p>

                        <p>
                            Profe: ${profe}
                        </p>

                        <p class="${cupos === 0 ? "sin-cupos" : ""}">
                            ${estadoCupo}
                        </p>

                    </div>
                `;
            }
        );
    }
}


// RENDERIZAR SELECT DE RESERVA

function renderizarSelectReserva() {

    selectReserva.innerHTML = "";


    let clasesConCupo =
        clasesDisponibles.filter(
            clase =>
                clase.cupos > 0 &&
                !misClases.includes(clase)
        );


    if (clasesConCupo.length === 0) {

        selectReserva.innerHTML = `
            <option value="">
                No hay clases disponibles
            </option>
        `;

        botonReservar.disabled =
            true;

    } else {

        botonReservar.disabled =
            false;


        let opciones =
            clasesConCupo.map(
                clase =>
                    `<option value="${clase.id}">
                        ${clase.nombre}
                    </option>`
            );


        opciones.forEach(
            opcion => {

                selectReserva.innerHTML +=
                    opcion;
            }
        );
    }
}


// FORMULARIO DE RESERVA

formularioReserva.addEventListener(
    "submit",
    function (event) {

        event.preventDefault();


        if (aptoMedico.checked === false) {

            mostrarMensaje(
                "Necesitás tener el apto médico al día para reservar.",
                "error"
            );

        } else {

            let idClase =
                parseInt(
                    selectReserva.value
                );


            let clase =
                clasesDisponibles.find(
                    clase =>
                        clase.id === idClase
                );


            if (!clase) {

                mostrarMensaje(
                    "No hay una clase disponible para reservar.",
                    "error"
                );

            } else if (
                misClases.includes(clase)
            ) {

                mostrarMensaje(
                    "Ya estás anotado a " +
                    clase.nombre,
                    "error"
                );

            } else if (
                clase.reservarCupo()
            ) {

                misClases.push(
                    clase
                );


                guardarEstado();


                mostrarMensaje(
                    "Te anotaste correctamente a " +
                    clase.nombre,
                    "exito"
                );


                aptoMedico.checked =
                    false;


                aplicarFiltro();

                renderizarReservas();

                renderizarSelectReserva();

            } else {

                mostrarMensaje(
                    "No quedan cupos para " +
                    clase.nombre,
                    "error"
                );
            }
        }
    }
);


// RENDERIZAR RESERVAS

function renderizarReservas() {

    contenedorReservas.innerHTML =
        "";


    if (misClases.length === 0) {

        contenedorReservas.innerHTML =
            "<p>Todavía no tenés reservas.</p>";

    } else {

        misClases.forEach(
            clase => {

                let clasesParaCambio =
                    clasesDisponibles.filter(
                        claseNueva =>
                            claseNueva.id !== clase.id &&
                            claseNueva.cupos > 0 &&
                            !misClases.includes(
                                claseNueva
                            )
                    );


                let opciones =
                    clasesParaCambio.map(
                        claseNueva =>
                            `<option value="${claseNueva.id}">
                                ${claseNueva.nombre}
                            </option>`
                    );


                let opcionesCambio =
                    "";


                opciones.forEach(
                    opcion => {

                        opcionesCambio =
                            opcionesCambio +
                            opcion;
                    }
                );


                if (
                    clasesParaCambio.length === 0
                ) {

                    opcionesCambio = `
                        <option value="">
                            No hay otras clases disponibles
                        </option>
                    `;
                }


                contenedorReservas.innerHTML += `
                    <div class="reserva">

                        <h3>
                            ${clase.nombre}
                        </h3>

                        <p>
                            Horario:
                            ${clase.horario}
                        </p>

                        <p>
                            Profe:
                            ${clase.profe}
                        </p>


                        <div class="acciones-reserva">

                            <button
                                class="btn-mostrar-cambio"
                                value="${clase.id}"
                            >
                                Cambiar reserva
                            </button>

                            <button
                                class="btn-cancelar"
                                value="${clase.id}"
                            >
                                Cancelar
                            </button>

                        </div>


                        <div
                            id="opciones-cambio-${clase.id}"
                            class="opciones-cambio"
                        >

                            <label>
                                Cambiar por:
                            </label>

                            <select
                                id="cambio-${clase.id}"
                            >
                                ${opcionesCambio}
                            </select>

                            <button
                                class="btn-cambiar"
                                value="${clase.id}"
                                ${
                                    clasesParaCambio.length === 0
                                        ? "disabled"
                                        : ""
                                }
                            >
                                Confirmar cambio
                            </button>

                        </div>

                    </div>
                `;
            }
        );


        // MOSTRAR OPCIONES PARA CAMBIAR

        const botonesMostrarCambio =
            document.querySelectorAll(
                ".btn-mostrar-cambio"
            );


        botonesMostrarCambio.forEach(
            boton => {

                boton.addEventListener(
                    "click",
                    function () {

                        let id =
                            boton.value;


                        let opcionesCambio =
                            document.getElementById(
                                "opciones-cambio-" +
                                id
                            );


                        opcionesCambio.style.display =
                            "flex";
                    }
                );
            }
        );


        // CONFIRMAR CAMBIO

        const botonesCambiar =
            document.querySelectorAll(
                ".btn-cambiar"
            );


        botonesCambiar.forEach(
            boton => {

                boton.addEventListener(
                    "click",
                    function () {

                        let idClaseActual =
                            parseInt(
                                boton.value
                            );


                        cambiarReserva(
                            idClaseActual
                        );
                    }
                );
            }
        );


        // CANCELAR RESERVA

        const botonesCancelar =
            document.querySelectorAll(
                ".btn-cancelar"
            );


        botonesCancelar.forEach(
            boton => {

                boton.addEventListener(
                    "click",
                    function () {

                        let id =
                            parseInt(
                                boton.value
                            );


                        cancelarReserva(
                            id
                        );
                    }
                );
            }
        );
    }
}


// CAMBIAR RESERVA

function cambiarReserva(
    idClaseActual
) {

    let claseActual =
        misClases.find(
            clase =>
                clase.id ===
                idClaseActual
        );


    let selectCambio =
        document.getElementById(
            "cambio-" +
            idClaseActual
        );


    let idClaseNueva =
        parseInt(
            selectCambio.value
        );


    let claseNueva =
        clasesDisponibles.find(
            clase =>
                clase.id ===
                idClaseNueva
        );


    if (!claseNueva) {

        mostrarMensaje(
            "No hay otra clase disponible para realizar el cambio.",
            "error"
        );

    } else if (
        misClases.includes(
            claseNueva
        )
    ) {

        mostrarMensaje(
            "Ya estás anotado a " +
            claseNueva.nombre,
            "error"
        );

    } else if (
        claseNueva.reservarCupo()
    ) {

        let posicion =
            misClases.indexOf(
                claseActual
            );


        claseActual.liberarCupo();


        misClases.splice(
            posicion,
            1,
            claseNueva
        );


        guardarEstado();


        mostrarMensaje(
            "Cambiaste " +
            claseActual.nombre +
            " por " +
            claseNueva.nombre,
            "exito"
        );


        aplicarFiltro();

        renderizarReservas();

        renderizarSelectReserva();

    } else {

        mostrarMensaje(
            "No quedan cupos para " +
            claseNueva.nombre,
            "error"
        );
    }
}


// CANCELAR RESERVA

function cancelarReserva(id) {

    let clase =
        misClases.find(
            clase =>
                clase.id === id
        );


    if (clase) {

        let posicion =
            misClases.indexOf(
                clase
            );


        clase.liberarCupo();


        misClases.splice(
            posicion,
            1
        );


        guardarEstado();


        mostrarMensaje(
            "Cancelaste tu reserva de " +
            clase.nombre,
            "exito"
        );


        aplicarFiltro();

        renderizarReservas();

        renderizarSelectReserva();

    } else {

        mostrarMensaje(
            "No se pudo cancelar la reserva.",
            "error"
        );
    }
}


// BUSCADOR

function aplicarFiltro() {

    let texto =
        buscador.value.toLowerCase();


    let clasesFiltradas =
        clasesDisponibles.filter(
            clase =>
                clase.nombre
                    .toLowerCase()
                    .includes(texto)
        );


    renderizarClases(
        clasesFiltradas
    );
}


// EVENTO DE TECLADO

buscador.addEventListener(
    "keyup",
    aplicarFiltro
);


// INICIAR APLICACIÓN

iniciarApp();