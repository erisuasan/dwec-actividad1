// ROL C — BÚSQUEDA Y FILTROS (para equipos de tres)
// En parejas se puede dejar sin completar: los otros retos funcionan igualmente.
import { renderizar } from './interfaz.js';

let busquedaActual = '';
let estadoActual = 'todas';

export function filtrarIncidencias(incidencias) {
  // RETO C1 — Debe devolver únicamente las incidencias visibles.
  // Pistas: filter(), includes(), toLowerCase().
  // Debe respetar busquedaActual y estadoActual ("todas", "pendientes", "resueltas").

  const textoBuscado = busquedaActual.trim().toLowerCase();

  return incidencias.filter((incidencia) => {
    const coincideTitulo = incidencia.titulo
      .toLowerCase()
      .includes(textoBuscado);

    const coincideEstado =
      estadoActual === 'todas' ||
      (estadoActual === 'pendientes' && !incidencia.resuelta) ||
      (estadoActual === 'resueltas' && incidencia.resuelta);

    return coincideTitulo && coincideEstado;
  });
}

export function iniciarFiltros() {
  const busqueda = document.querySelector('#busqueda');
  const selectorEstado = document.querySelector('#filtro-estado');

  // RETO C2 — Registra los siguientes eventos:
  // - "input" en busqueda: actualiza busquedaActual y llama a renderizar().
  // - "change" en selectorEstado: actualiza estadoActual y llama a renderizar().
  // PISTA: busqueda.value, selectorEstado.value

  if (busqueda) {
    busqueda.addEventListener('input', () => {
      busquedaActual = busqueda.value;
      renderizar();
    });
  }

  if (selectorEstado) {
    selectorEstado.addEventListener('change', () => {
      estadoActual = selectorEstado.value;
      renderizar();
    });
  }
}
