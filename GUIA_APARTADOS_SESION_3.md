# Guía de correspondencia — Sesión 3 de Sass

Proyecto acumulativo: `ejemplo-sass`, tres tarjetas (Baloncesto, Natación, Atletismo).
Este ZIP representa **el resultado final de la sesión 3, incluido el ejercicio individual del bloque 6**. Los comentarios `SESIÓN 3 · APARTADO ...` dentro de los archivos identifican los cambios.

| Apartado de los apuntes | Archivo(s) | Resultado aplicado |
|---|---|---|
| Bloque 0 | Ninguno | Comprobación de la sesión 2; no cambia código. |
| 1.1 | `_mixins.scss`, `_buttons.scss` | Explicación de parámetro y argumento sobre código existente. |
| 1.2 | `abstracts/_mixins.scss` | `estilo-boton($color, $color-hover: #10243E)`; segundo parámetro opcional. |
| 1.3 | `components/_buttons.scss` | Atletismo pasa navy→naranja usando segundo argumento; se elimina su `&:hover` extra. |
| 1.4 | Ninguno | Argumentos con nombre: demostración, se conserva la sintaxis posicional. |
| 2.1 | `abstracts/_mixins.scss` | `respond-up` con `@content`. |
| 2.2 | `layout/_grid.scss` | `@include estilos.respond-up { ... }` reemplaza al `@media` directo. |
| 3.1 | `abstracts/_functions.scss` | Nuevo archivo con `rem()` y `sass:math`. |
| 3.2 | `abstracts/_index.scss` | Se añade `@forward 'functions';`. |
| 3.3 | `base/_general.scss` | `max-width: estilos.rem(1100px)`; se compila a `68.75rem`. |
| 4.1–4.2 | Ninguno final | `%placeholder` y `@extend` se prueban en archivos temporales, que se eliminan. |
| 5.1 | `abstracts/_mixins.scss` | `focus-ring` con dos parámetros opcionales. |
| 5.2 | `components/_buttons.scss` | `focus-ring` aplicado al botón original y a las tres variantes. |
| 5.3 | Varios | Revisión de dependencias y estructura. |
| 6 | `_mixins.scss`, `_cards.scss` | `card-surface` aplicado a `.tarjeta` (ejercicio individual resuelto). |

## Estructura final

```
ejemplo-sass/
├── index.html
├── package.json
├── scss/
│   ├── main.scss
│   ├── abstracts/
│   │   ├── _variables.scss
│   │   ├── _mixins.scss
│   │   ├── _functions.scss
│   │   └── _index.scss
│   ├── base/_general.scss
│   ├── layout/_grid.scss
│   └── components/
│       ├── _cards.scss
│       └── _buttons.scss
└── css/style.css
```

## Para probar en Windows / PowerShell

Desde la carpeta `ejemplo-sass`:

```powershell
npm.cmd install
.\node_modules\.bin\sass.cmd --watch scss/main.scss:css/style.css
```

`css/style.css` está incluido para abrir `index.html` directamente. No editar el CSS generado. `node_modules` no se distribuye en el ZIP.

**Comprobaciones**: Baloncesto naranja→navy; Natación verde→navy; Atletismo navy→naranja. Foco visible al pulsar Tab. Rejilla de 1 columna hasta 779px y 3 columnas desde 780px.

**Nota**: el proyecto refleja el resultado final; para impartir cada paso, sigue el orden de la guía docente. Los comentarios de los archivos son anotaciones pedagógicas, no CSS visible.
