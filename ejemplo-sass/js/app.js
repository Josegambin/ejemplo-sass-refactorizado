const botonesFiltro = document.querySelectorAll("[data-filtro]");
const tarjetas = document.querySelectorAll(".tarjeta[data-categoria]");
const contador = document.querySelector("#contador-resultados");
botonesFiltro.forEach((boton) => {
  boton.addEventListener("click", () => {
    const categoriaElegida = boton.dataset.filtro;
    let visibles = 0;
    tarjetas.forEach((tarjeta) => {
      const coincide =
        categoriaElegida === "todos" ||
        tarjeta.dataset.categoria === categoriaElegida;
      tarjeta.hidden = !coincide;
      if (coincide) visibles++;
    });
    botonesFiltro.forEach((otroBoton) => {
      otroBoton.setAttribute("aria-pressed", String(otroBoton === boton));
    });
    contador.textContent = `${visibles} de ${tarjetas.length} deportes`;
  });
});
