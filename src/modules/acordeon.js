export function acordeonFuncional() {
  const btnContenedor = document.getElementsByClassName("contenedor");

  for (const elemento of btnContenedor) {
    elemento.addEventListener("click", () => {
      elemento.classList.toggle("activo");
    });
  }
}
