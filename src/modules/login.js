export function configuracionLogin() {
  const formulario = document.getElementById("formulario-login");
  const mensajeContenedor = document.getElementById("mensaje");
  const botonEntrar = document.getElementById("btnSubmit");

  function cuentaAdmin() {
    const cuenta = {
      nombre: "admin",
      correo: "123@123.com",
      clave: "123",
    };

    localStorage.setItem("cuentaAdmin", JSON.stringify(cuenta));
  }

  function validarCuenta(nombreIngresado, claveIngresada) {
    const cuentaAdmin = JSON.parse(localStorage.getItem("cuentaAdmin"));

    if (
      nombreIngresado === cuentaAdmin.nombre &&
      claveIngresada === cuentaAdmin.clave
    ) {
      alert(`Bienvenido ${cuentaAdmin.nombre}`);
      return;
    }

    return false;
  }

  cuentaAdmin();

  formulario.addEventListener("submit", (e) => {
    e.preventDefault();

    const datosFormulario = new FormData(e.target);
    const nombre = datosFormulario.get("name");
    const correo = datosFormulario.get("email");
    const clave = datosFormulario.get("pass");

    const adminTrue = validarCuenta(nombre, clave);

    if (adminTrue) return;

    if (nombre.trim() === "" || correo.trim() === "") {
      alert("Ingresa los datos correctos.");
      return;
    }

    function mostrarMensaje(textoContendio, clase) {
      mensajeContenedor.innerHTML = "";

      const texto = document.createElement("div");
      texto.textContent = textoContendio;
      texto.className = clase;
      mensajeContenedor.appendChild(texto);

      botonEntrar.disabled = true;
      botonEntrar.style.opacity = "0.5s";

      setTimeout(() => {
        texto.remove();
        botonEntrar.disabled = false;
        botonEntrar.style.opacity = "1";
      }, 2000);
    }

    function leerFormulario() {
      let cuentas = JSON.parse(localStorage.getItem("cuentas")) ?? [];

      const verificarDobles = cuentas.some(
        (cuenta) => cuenta.nombre === nombre || cuenta.correo === correo,
      );

      if (verificarDobles) {
        mostrarMensaje(
          "¡Error!, ya existe esa cuenta con ese nombre o correo.",
          "texto-error",
        );
        return false;
      }

      const cuentaNueva = { nombre, correo, clave };
      cuentas.push(cuentaNueva);
      localStorage.setItem("cuentas", JSON.stringify(cuentas));

      mostrarMensaje("Cuenta guardada con éxito.", "texto-aviso");
      return true;
    }

    const exito = leerFormulario();
    if (exito) {
      validarCuenta();
    }
  });
}
