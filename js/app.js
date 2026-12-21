// SESIÓN 4 · BLOQUE 2B: activar y desactivar el tema nocturno.
const botonTema = document.querySelector('#cambiar-tema');
botonTema.addEventListener('click', () => {
  const modoNocturno = document.body.classList.toggle('tema-nocturno');
  botonTema.textContent = modoNocturno ? 'Activar modo claro' : 'Activar modo nocturno';
  botonTema.setAttribute('aria-pressed', String(modoNocturno));
});

// SESIÓN 4 · BLOQUE 2C: filtrar tarjetas deportivas.
const botonesFiltro = document.querySelectorAll('[data-filtro]');
const tarjetas = document.querySelectorAll('.tarjeta[data-categoria]');
const contador = document.querySelector('#contador-resultados');

botonesFiltro.forEach((boton) => {
  boton.addEventListener('click', () => {
    const categoriaElegida = boton.dataset.filtro;
    let visibles = 0;

    tarjetas.forEach((tarjeta) => {
      const coincide = categoriaElegida === 'todos' ||
        tarjeta.dataset.categoria === categoriaElegida;
      tarjeta.hidden = !coincide;
      if (coincide) visibles++;
    });

    botonesFiltro.forEach((otroBoton) => {
      otroBoton.setAttribute('aria-pressed', String(otroBoton === boton));
    });

    contador.textContent = `${visibles} de ${tarjetas.length} deportes`;
  });
});
