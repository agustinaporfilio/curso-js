# Gym Manager

Gym Manager es un simulador de gestión de clases de gimnasio desarrollado con HTML, CSS y JavaScript.

El proyecto permite consultar clases disponibles, realizar reservas, modificar una reserva y cancelarla mediante una interfaz completamente dinámica construida con DOM.

## Funcionalidades

El simulador permite:

- Ver las clases disponibles.
- Buscar clases en tiempo real.
- Reservar una clase.
- Validar el apto médico antes de realizar una reserva.
- Ver las reservas realizadas.
- Cambiar una reserva por otra clase.
- Cancelar una reserva.
- Visualizar los cupos disponibles de cada clase.
- Recibir mensajes visuales de éxito o error.
- Mostrar automáticamente cuando una clase se queda sin cupos.

## Clases disponibles

Actualmente el sistema incluye:

- BodyCombat
- BodyPump
- Funcional
- Spinning
- Yoga
- Personalizada

Cada clase contiene información sobre:

- Nombre.
- Horario.
- Profesor.
- Cantidad de cupos disponibles.

## Tecnologías utilizadas

- HTML
- CSS
- JavaScript

## Conceptos utilizados

Durante el desarrollo se aplicaron distintos conceptos de JavaScript, entre ellos:

- Variables y constantes.
- Condicionales.
- Funciones.
- Arrays.
- Clases y objetos.
- Métodos de arrays.
- Funciones de orden superior.
- Manipulación del DOM.
- Eventos.
- Renderizado dinámico.
- Template strings.

También se utilizan métodos como:

- `find()` para buscar clases por id.
- `filter()` para filtrar clases según distintas condiciones.
- `map()` para transformar información del array.
- `includes()` para validar reservas existentes.
- `indexOf()` para localizar una reserva.
- `splice()` para modificar el array de reservas.

## DOM y eventos

La interfaz se genera y actualiza dinámicamente mediante JavaScript.

Se utilizan eventos para:

- Reservar una clase.
- Cambiar una reserva.
- Cancelar una reserva.
- Buscar clases mientras el usuario escribe.
- Validar y enviar el formulario de reserva.

Toda la interacción se realiza directamente desde la página, sin utilizar `prompt`, `alert` ni `console.log`.

## Estructura del proyecto

```text
CURSO-JAVASCRIPT/
│
├── index.html
├── README.md
│
├── css/
│   └── style.css
│
└── js/
    └── main.js
```

## Cómo ejecutar el proyecto

1. Descargar o clonar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Abrir `index.html` utilizando Live Server o directamente desde el navegador.
4. Interactuar con las clases y reservas desde la interfaz.

No es necesario recargar la página para actualizar las reservas, los cupos o los resultados del buscador.

Cada clase contiene información sobre su nombre, horario, profesor y cantidad de cupos disponibles.

