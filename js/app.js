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

function filtrarPorCategoria(lista, categoria) {
  if (categoria === 'todas') {
    return [...lista];
  }

  return lista.filter((item) => item.categoria === categoria);
}

function buscarPorTexto(lista, texto) {
  const consulta = texto.trim().toLocaleLowerCase('es');
  if (!consulta) {
    return [...lista];
  }

  return lista.filter((item) => (
    `${item.nombre} ${item.descripcion}`.toLocaleLowerCase('es').includes(consulta)
  ));
}

function ordenarItems(lista, criterio) {
  const copia = [...lista];

  if (criterio === 'valor-asc') {
    return copia.sort((a, b) => a[configuracion.campoOrden] - b[configuracion.campoOrden]);
  }

  if (criterio === 'valor-desc') {
    return copia.sort((a, b) => b[configuracion.campoOrden] - a[configuracion.campoOrden]);
  }

  return copia.sort((a, b) => a.nombre.localeCompare(b.nombre, 'es'));
}

function aplicarFiltros(lista, estadoActual) {
  const porCategoria = filtrarPorCategoria(lista, estadoActual.categoria);
  const porTexto = buscarPorTexto(porCategoria, estadoActual.texto);
  return ordenarItems(porTexto, estadoActual.orden);
}

/* ---------------------------------------------------------------
 * Issue #4 - Eventos (estas sí usan el DOM)
 * --------------------------------------------------------------- */

function actualizarVista() {
  const resultados = aplicarFiltros(items, estado);
  const catalogo = document.getElementById('catalogo');
  const contador = document.getElementById('contador');

  catalogo.innerHTML = generarHTML(resultados);
  contador.textContent = `Mostrando ${resultados.length} de ${items.length} resultados`;
}

function iniciar() {
  const botones = document.querySelectorAll('[data-categoria]');
  const buscador = document.getElementById('buscador');
  const orden = document.getElementById('orden');

  botones.forEach((boton) => {
    boton.addEventListener('click', () => {
      estado.categoria = boton.dataset.categoria;
      botones.forEach((opcion) => {
        opcion.setAttribute('aria-pressed', String(opcion === boton));
      });
      actualizarVista();
    });
  });

  buscador.addEventListener('input', (evento) => {
    estado.texto = evento.currentTarget.value;
    actualizarVista();
  });

  orden.addEventListener('change', (evento) => {
    estado.orden = evento.currentTarget.value;
    actualizarVista();
  });

  actualizarVista();
}

// No cambies estas líneas: así el archivo también carga en el verificador,
// donde no existe document.
if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', iniciar);
}
