document.addEventListener("DOMContentLoaded", () => {
  const botones = document.querySelectorAll(".btn-filtro");
  const ramas = document.querySelectorAll(".rama-temporal");

  if (!botones.length || !ramas.length) return;

  botones.forEach((boton) => {
    boton.addEventListener("click", () => {
      const filtro = boton.dataset.filtro;

      botones.forEach((b) => b.classList.remove("activo"));
      boton.classList.add("activo");

      ramas.forEach((rama) => {
        const linea = rama.dataset.linea;
        const mostrar = filtro === "todas" || linea === filtro;
        rama.hidden = !mostrar;
      });
    });
  });
});
