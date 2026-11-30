document.querySelectorAll('.encabezado a[href^="#"]').forEach((enlace) => {
  enlace.addEventListener("click", (evento) => {
    const idSeccion = enlace.getAttribute("href").slice(1);
    const seccion = document.getElementById(idSeccion);

    if (!seccion) {
      return;
    }

    evento.preventDefault();
    history.pushState(null, "", `#${idSeccion}`);
    const menuMovil = enlace.closest(".menu-movil");

    if (menuMovil) {
      menuMovil.open = false;
    }

    seccion.scrollIntoView({ behavior: "smooth", block: "center" });
  });
});

window.addEventListener("popstate", () => {
  const idSeccion = window.location.hash.slice(1);
  const seccion = document.getElementById(idSeccion);

  if (seccion) {
    seccion.scrollIntoView({ behavior: "smooth", block: "center" });
  }
});
