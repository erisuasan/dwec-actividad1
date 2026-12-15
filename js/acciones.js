// ROL B
import { alternarResuelta, eliminarIncidencia } from './estado.js';
import { renderizar, mostrarMensaje } from './interfaz.js';

export function iniciarAcciones() {
  const lista = document.querySelector('#lista-incidencias');

  lista.addEventListener('click', (evento) => {
    const boton = evento.target.closest('button[data-accion]');
    if (!boton || !lista.contains(boton)) return;

    const accion = boton.dataset.accion;
    const id = Number(boton.dataset.id);

    if (accion === 'alternar') {
      if (!alternarResuelta(id)) return;
      renderizar();
      mostrarMensaje('Estado de la incidencia actualizado.');
      return;
    }

    if (accion === 'eliminar') {
      if (!eliminarIncidencia(id)) return;
      renderizar();
      mostrarMensaje('Incidencia eliminada.');
    }
  });
}
