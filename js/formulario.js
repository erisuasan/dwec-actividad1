// ROL A — FORMULARIO
// Solo debes modificar este archivo durante tu primer reto.
import { crearIncidencia } from './estado.js';
import { renderizar, mostrarMensaje } from './interfaz.js';

export function iniciarFormulario() {
  const formulario = document.querySelector('#form-incidencia');

  // RETO A — Completa estos pasos:
  // 1. Escucha el evento "submit" del formulario con addEventListener().
  // 2. Usa evento.preventDefault() para impedir la recarga de la página.
  // 3. Lee el título y la prioridad con new FormData(formulario).
  // 4. Comprueba que el título, sin espacios en los extremos, tenga >= 3 caracteres.
  // 5. Llama a crearIncidencia({ titulo, prioridad }).
  // 6. Si se ha creado, llama a renderizar() y formulario.reset().
  // 7. Usa mostrarMensaje() para informar del resultado.

  // PISTA: formulario.addEventListener("submit", evento => { ... });
  // PISTA: const datos = new FormData(formulario);
  // PISTA: datos.get("titulo") y datos.get("prioridad")

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();
    const datos = new FormData(formulario);
    let titulo = datos.get('titulo');
    let prioridad = datos.get('prioridad');
    if (typeof titulo === 'string' && titulo.trim().length >= 3) {
      const incidencia = crearIncidencia({ titulo, prioridad });
      if (incidencia) {
        renderizar();
        formulario.reset();
        mostrarMensaje('Incidencia creada correctamente.');
      } else {
        mostrarMensaje('No se pudo crear la incidencia.');
      }
    }
  });

  // Mientras esta función esté incompleta, el formulario no añade tarjetas.
  //void formulario;
  //void crearIncidencia;
  //void renderizar;
  //void mostrarMensaje;
}
