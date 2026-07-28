// ----- Referencias del DOM -----
const tiempoEl = document.getElementById('tiempo');
const btnIniciar = document.getElementById('btnIniciar');
const btnPausar = document.getElementById('btnPausar');
const btnReset = document.getElementById('btnReset');

// ----- Variables de estado -----
let idIntervalo = null;       // guarda el setInterval activo, para poder detenerlo
let tiempoInicio = 0;         // momento (en ms) en que arrancó o se reanudó el cronómetro
let tiempoAcumulado = 0;      // ms acumulados de tramos anteriores (antes de una pausa)
let corriendo = false;        // indica si el cronómetro está contando en este momento

// Agrega un cero adelante si el número tiene un solo dígito
function conCeroAdelante(numero, cantidadDigitos = 2) {
  return numero.toString().padStart(cantidadDigitos, '0');
}

// Convierte milisegundos totales a formato HH:MM:SS.cc (cc = centésimas)
function formatearTiempo(msTotal) {
  const centesimas = Math.floor((msTotal % 1000) / 10);
  const segundosTotales = Math.floor(msTotal / 1000);
  const segundos = segundosTotales % 60;
  const minutosTotales = Math.floor(segundosTotales / 60);
  const minutos = minutosTotales % 60;
  const horas = Math.floor(minutosTotales / 60);

  return `${conCeroAdelante(horas)}:${conCeroAdelante(minutos)}:${conCeroAdelante(segundos)}.${conCeroAdelante(centesimas)}`;
}

// Actualiza el texto en pantalla con el tiempo transcurrido
function actualizarPantalla() {
  // Date.now() - tiempoInicio = lo que pasó desde que arrancó/reanudó este tramo
  const msTranscurridos = tiempoAcumulado + (Date.now() - tiempoInicio);
  tiempoEl.textContent = formatearTiempo(msTranscurridos);
}

// ----- Iniciar el cronómetro -----
function iniciar() {
  if (corriendo) return; // evita arrancar dos veces si ya está corriendo

  corriendo = true;
  tiempoInicio = Date.now();

  // Actualizamos la pantalla cada 10 ms para que se vean fluidas las centésimas
  idIntervalo = setInterval(actualizarPantalla, 10);

  btnIniciar.disabled = true;
  btnPausar.disabled = false;
}

// ----- Pausar el cronómetro -----
function pausar() {
  if (!corriendo) return;

  corriendo = false;
  clearInterval(idIntervalo);

  // Guardamos en tiempoAcumulado todo lo que pasó hasta este momento
  tiempoAcumulado += Date.now() - tiempoInicio;

  btnIniciar.disabled = false;
  btnPausar.disabled = true;
}

// ----- Reiniciar el cronómetro a 0 -----
function reset() {
  corriendo = false;
  clearInterval(idIntervalo);
  tiempoAcumulado = 0;
  tiempoInicio = 0;

  tiempoEl.textContent = formatearTiempo(0);

  btnIniciar.disabled = false;
  btnPausar.disabled = true;
}

// ----- Eventos -----
btnIniciar.addEventListener('click', iniciar);
btnPausar.addEventListener('click', pausar);
btnReset.addEventListener('click', reset);
