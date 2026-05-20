import { inicializarPosts } from "./posts.js";
import { postsCuerpo } from "./data.js";

export function configuracionBuscador() {
  const divSearch = `<input
              type="search"
              name="search"
              id="search"
              placeholder="Búsqueda"
            />`;

  document.getElementById("searchbox").innerHTML = divSearch;

  const inputBusqueda = document.querySelector("#search");

  inputBusqueda.addEventListener("input", (e) => {
    const termino = e.target.value.toLowerCase().trim();

    const filtro = postsCuerpo.filter((post) => {
      const titulo = post.titulo.toLowerCase();
      const cuerpo = post.contenido.toLowerCase();

      return titulo.includes(termino) || cuerpo.includes(termino);
    });

    inicializarPosts(filtro);
  });
}
