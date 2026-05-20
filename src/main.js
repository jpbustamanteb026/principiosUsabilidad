import { dibujarLayout } from "./modules/layout.js";
import { inicializarCarrousel } from "./modules/slider.js";
import { inicializarPosts } from "./modules/posts.js";
import { configuracionBuscador } from "./modules/busqueda.js";
import { configuracionLogin } from "./modules/login.js";
import { acordeonFuncional } from "./modules/acordeon.js";
import { configuracionPomodoro } from "./modules/pomodoro.js";

dibujarLayout();

if (document.getElementById("formulario-login")) {
  inicializarCarrousel();
  inicializarPosts();
  configuracionBuscador();
  configuracionLogin();
}

if (document.getElementById("acordeon")) {
  acordeonFuncional();
}

if (document.getElementById("reloj")) {
  configuracionPomodoro();
}
