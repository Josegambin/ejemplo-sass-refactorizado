# Sesión 4 · Explora Sports: filtros y modo nocturno

Proyecto acumulativo de Baloncesto, Natación y Atletismo.

## Prueba inmediata
Abre `index.html`: el CSS de **vista previa** incluido permite comprobar filtros y tema nocturno sin instalar nada. Este CSS se preparó para la demostración y **no procede de una compilación Sass**.

## Compilación oficial en Windows PowerShell
```powershell
npm.cmd install
.\node_modules\.bin\sass.cmd --watch scss/main.scss:css/style.css
```
La compilación sustituye el CSS de vista previa por el generado a partir de los archivos SCSS. **Nunca edites a mano el CSS generado.**

## Comprobaciones
1. «Todos» muestra 3 de 3.
2. «Equipo» muestra solo Baloncesto y 1 de 3.
3. «Acuáticos» muestra solo Natación y 1 de 3.
4. «Individuales» muestra solo Atletismo y 1 de 3.
5. «Activar modo nocturno» cambia fondos y textos, también mientras hay un filtro activo.
6. El teclado puede activar los controles y el botón activo se marca con `aria-pressed`.

## Archivos nuevos
- `scss/components/_filters.scss`: interfaz, variantes Sass y animación.
- `js/app.js`: comportamiento de filtros y cambio de tema.

## Archivos modificados
- `index.html`: controles, contador y `data-categoria`.
- `scss/abstracts/_variables.scss`: mapa `$categorias-deportes`.
- `scss/main.scss`: incorpora `_filters.scss`.
- `css/style.css`: vista previa funcional; reemplazar al compilar Sass.
