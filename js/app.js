/*
 * app.js - JavaScript que construye la interfaz
 *
 * Los NOMBRES de las funciones y sus parámetros no se cambian: el
 * verificador las llama así. Lo que hay dentro lo escribes tú.
 *
 * Las funciones de los issues #3 y #4 (crearCard, generarHTML, filtrar,
 * buscar, ordenar, aplicarFiltros) NO tocan el DOM: reciben datos y
 * devuelven datos o texto. Solo actualizarVista() e iniciar() usan document.
 *
 * Consulta:
 *   https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Template_literals
 *   https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/map
 *   https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/filter
 *   https://developer.mozilla.org/es/docs/Web/JavaScript/Reference/Global_Objects/Array/sort
 *   https://developer.mozilla.org/es/docs/Web/API/EventTarget/addEventListener
 *   https://es.javascript.info/array-methods
 */

// Estado de la interfaz: lo que la persona eligió en los controles.
const estado = {
  categoria: 'todas',
  texto: '',
  orden: 'nombre-asc'
};

/* ---------------------------------------------------------------
 * Issue #3 - Datos a tarjetas
 * --------------------------------------------------------------- */

// TODO: devuelve un TEXTO con el HTML de UNA tarjeta.
// Debe tener: un article con clase card (dentro de una columna si tu
// #catalogo no usa row-cols), la imagen con src = item.imagen y un alt
// descriptivo, card-body, un h3 con clase card-title y el nombre,
// un badge con la categoría, la descripción, el valor de
// item[configuracion.campoOrden] con su etiqueta, y tus 2 campos propios.
function escaparHTML(valor) {
  return String(valor).replace(/[&<>"']/g, (caracter) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  })[caracter]);
}

function crearCard(item) {
  const valor = new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0
  }).format(item[configuracion.campoOrden]);

  return `
    <article class="card rounded-4 border-0 h-100">
      <img class="card-img-top" src="${escaparHTML(item.imagen)}" alt="${escaparHTML(`Planta ${item.nombre}`)}">
      <div class="card-body">
        <span class="badge rounded-pill text-bg-success mb-2">${escaparHTML(item.categoria)}</span>
        <h3 class="card-title">${escaparHTML(item.nombre)}</h3>
        <p class="card-text">${escaparHTML(item.descripcion)}</p>
        <p class="card-text"><strong>${escaparHTML(configuracion.etiquetaValor)}:</strong> ${escaparHTML(valor)}</p>
        <dl class="mb-0">
          <div class="d-flex justify-content-between gap-3">
            <dt>Riego</dt>
            <dd class="text-end">${escaparHTML(item.riego)}</dd>
          </div>
          <div class="d-flex justify-content-between gap-3">
            <dt>Luz</dt>
            <dd class="text-end">${escaparHTML(item.luz)}</dd>
          </div>
        </dl>
      </div>
    </article>`;
}

// TODO: devuelve el HTML de TODAS las tarjetas de la lista (map + join).
// Si la lista está vacía, devuelve un mensaje (por ejemplo un <p>) que
// diga que no hay resultados.
function generarHTML(lista) {
  if (lista.length === 0) {
    return '<p class="col-12 text-center py-4">No hay plantas que coincidan con tu búsqueda.</p>';
  }

  return lista.map((item) => crearCard(item)).join('');
}

/* ---------------------------------------------------------------
 * Issue #4 - Filtrar, buscar y ordenar
 * Ninguna de estas funciones modifica la lista que recibe.
 * --------------------------------------------------------------- */

// TODO: devuelve solo los elementos de esa categoría.
// Si categoria es 'todas', devuelve todos.
function filtrarPorCategoria(lista, categoria) {

}

// TODO: devuelve los elementos cuyo nombre o descripcion contienen el
// texto, sin importar mayúsculas ni espacios al inicio o al final.
// Si el texto está vacío, devuelve todos.
function buscarPorTexto(lista, texto) {

}

// TODO: devuelve una COPIA ordenada según el criterio:
//   'nombre-asc'  A a Z por nombre (localeCompare)
//   'valor-asc'   de menor a mayor según item[configuracion.campoOrden]
//   'valor-desc'  de mayor a menor
function ordenarItems(lista, criterio) {

}

// TODO: aplica las tres funciones anteriores en cadena según el estado
// ({ categoria, texto, orden }) y devuelve la lista resultante.
function aplicarFiltros(lista, estadoActual) {

}

/* ---------------------------------------------------------------
 * Issue #4 - Eventos (estas sí usan el DOM)
 * --------------------------------------------------------------- */

// TODO: calcula la lista con aplicarFiltros(items, estado), pinta el
// resultado en #catalogo con innerHTML y actualiza #contador
// (por ejemplo "Mostrando 5 de 12 resultados").
function actualizarVista() {
  const catalogo = document.getElementById('catalogo');
  const contador = document.getElementById('contador');

  catalogo.innerHTML = generarHTML(items);
  contador.textContent = `Mostrando ${items.length} plantas`;
}

// TODO: conecta los eventos y pinta por primera vez.
//   click  en cada botón con data-categoria: actualiza estado.categoria
//          y aria-pressed ("true" en el elegido, "false" en los demás)
//   input  en #buscador: actualiza estado.texto
//   change en #orden: actualiza estado.orden
// Después de cada cambio llama a actualizarVista().
function iniciar() {
  actualizarVista();
}

// No cambies estas líneas: así el archivo también carga en el verificador,
// donde no existe document.
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', iniciar);
}
