import { postsCuerpo } from "./data.js";

export function inicializarPosts(lista = postsCuerpo) {
  const articulos = document.querySelector(".articulos");
  let html = "";

  if (lista.length === 0) {
    articulos.innerHTML = `<div class="no-busqueda"><a href="/5_Proyecto_JSModerno/index.html">No se encuentra tu búsqueda.</a></div>`;
    return;
  }

  lista.forEach((post) => {
    html += `<article class="articulo">
        <h3 class="titulo-articulo">${post.titulo}</h3>

        <p>${post.contenido}</p>
        <a href="${post.enlace}" target="_blank" class="btn">[<div class="texto-enlace">Leer más</div>]</a>
        <div class="footer-articulos">
        <p>por <div id="autor-post">${post.autor}</div>, el ${post.fecha}</p>
        </div>

      </article>`;
  });

  articulos.innerHTML = html;
}
