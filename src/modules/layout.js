export function dibujarLayout() {
  const headerHTML = `
    <header>
    <div id="redes-header"><a href="https://www.behance.net/JuanBermudezB" target="_blank">[<p>Behance</p>]</a><a href="https://github.com/jpbustamanteb026" target="_blank">[<p>Github</p>]</a></div>
        <a href="index.html" id="tituloPrincipal"><img src="./public/assets/img/header.svg" ></a>
        <nav class="nav-links">
          <ul>
            <li><a href="./index.html">INICIO</a></li>
            <li><a href="./reloj.html">POMODORO</a></li>
            <li><a href="./sobreProyecto.html">SOBRE EL PROYECTO</a></li>
          </ul>
          <div id="searchbox"></div>
        </nav>
      </header>
    `;

  const footerHTML = `
    <footer>
      <p>Todos los derechos reservados a Juan Pablo Bustamante</p>
      <a href="#top" class="back-to-top"><p>[</p>Ir arriba<p>]</p></a>
    </footer>
    `;

  document.getElementById("header-placeholder").innerHTML = headerHTML;
  document.getElementById("footer-placeholder").innerHTML = footerHTML;
}
