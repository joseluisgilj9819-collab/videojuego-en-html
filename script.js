// Elementos principales de la interfaz.
const casillas = document.querySelectorAll('.casilla');
const estado = document.getElementById('estado');
const btnReiniciar = document.getElementById('btn-reiniciar');
const scoreXEl = document.getElementById('score-x');
const scoreOEl = document.getElementById('score-o');
const scoreDrawEl = document.getElementById('score-draw');

// Estado interno del juego.
let tablero = Array(9).fill('');
let jugadorActual = 'X';
let juegoActivo = true;

// Marcador acumulado (no se reinicia al limpiar el tablero).
const marcador = {
  X: 0,
  O: 0,
  empates: 0,
};

// Combinaciones ganadoras posibles en un tablero 3x3.
const combinacionesGanadoras = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Coloca una ficha si la casilla es válida y el juego sigue activo.
function manejarClick(evento) {
  const casilla = evento.target;
  const indice = Number(casilla.dataset.index);

  if (!juegoActivo || tablero[indice] !== '') return;

  tablero[indice] = jugadorActual;
  casilla.textContent = jugadorActual;
  casilla.classList.add(jugadorActual.toLowerCase());
  casilla.disabled = true;

  if (hayGanador()) {
    estado.textContent = `¡El jugador ${jugadorActual} gana esta ronda!`;
    marcador[jugadorActual]++;
    actualizarMarcador();
    juegoActivo = false;
    desactivarTablero();
    return;
  }

  if (tableroCompleto()) {
    estado.textContent = '¡Empate! No quedan movimientos.';
    marcador.empates++;
    actualizarMarcador();
    juegoActivo = false;
    return;
  }

  jugadorActual = jugadorActual === 'X' ? 'O' : 'X';
  estado.textContent = `Turno del jugador ${jugadorActual}`;
}

// Verifica si el jugador actual cumple una combinación ganadora.
function hayGanador() {
  return combinacionesGanadoras.some((combinacion) =>
    combinacion.every((indice) => tablero[indice] === jugadorActual)
  );
}

// Comprueba si ya se han jugado las 9 casillas.
function tableroCompleto() {
  return tablero.every((casilla) => casilla !== '');
}

// Actualiza los valores del marcador en pantalla.
function actualizarMarcador() {
  scoreXEl.textContent = marcador.X;
  scoreOEl.textContent = marcador.O;
  scoreDrawEl.textContent = marcador.empates;
}

// Bloquea todas las casillas al terminar una ronda.
function desactivarTablero() {
  casillas.forEach((casilla) => {
    casilla.disabled = true;
  });
}

// Limpia únicamente el tablero para iniciar una nueva ronda.
function reiniciarTablero() {
  tablero = Array(9).fill('');
  jugadorActual = 'X';
  juegoActivo = true;

  casillas.forEach((casilla) => {
    casilla.textContent = '';
    casilla.classList.remove('x', 'o');
    casilla.disabled = false;
  });

  estado.textContent = `Turno del jugador ${jugadorActual}`;
}

// Eventos de juego.
casillas.forEach((casilla) => {
  casilla.addEventListener('click', manejarClick);
});

btnReiniciar.addEventListener('click', reiniciarTablero);
