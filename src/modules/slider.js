export function inicializarCarrousel() {
  const carrousel = document.querySelector(".carrousel ul");
  const slides = document.querySelectorAll(".carrousel li");
  const prevBtn = document.querySelector(".prev-btn");
  const nextBtn = document.querySelector(".next-btn");
  const indicatorsContainer = document.querySelector(".indicators");

  // índice del slide actual
  let indiceActual = 0;
  // Crear dot por cada slide
  slides.forEach((_, index) => {
    const dot = document.createElement("span");
    dot.dataset.index = index;
    if (index === 0) dot.classList.add("active");
    indicatorsContainer.appendChild(dot);
  });

  const indicators = document.querySelectorAll(".indicators span");

  // Función que muestra el slide por su índice
  function mostrarSlide(index) {
    if (index < 0) {
      indiceActual = slides.length - 1;
    } else if (index >= slides.length) {
      indiceActual = 0;
    } else {
      indiceActual = index;
    }

    // Desplazar al slide actual usando scrollIntoView
    slides[indiceActual].scrollIntoView({
      behavior: "smooth",
      block: "nearest",
      inline: "start",
    });

    actualizarIndicadores();
  }

  // Manejo del dot inferior
  function actualizarIndicadores() {
    indicators.forEach((dot, i) => {
      dot.classList.toggle("active", i === indiceActual);
    });
  }

  // Eventos listener para los botones
  prevBtn.addEventListener("click", () => {
    mostrarSlide(indiceActual - 1);
  });

  nextBtn.addEventListener("click", () => {
    mostrarSlide(indiceActual + 1);
  });

  indicators.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      mostrarSlide(index);
    });
  });
}
