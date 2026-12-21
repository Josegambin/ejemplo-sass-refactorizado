# Proyecto `ejemplo-sass` — sesión 4 terminada

**Proyecto acumulativo:** tres tarjetas deportivas (Baloncesto, Natación y Atletismo).  
**Documento de referencia:** `Sesion_4_Sass_Tres_Tarjetas_Apuntes_Alumnado.docx`.  
**Punto de partida:** proyecto final de la sesión 3.  
**Estado de entrega:** al finalizar el bloque 6, con los ejercicios temporales retirados.

## 1. Archivos modificados y apartados

| Apartado de los apuntes | Archivo | Cambio que queda en el proyecto |
|---|---|---|
| **1.1. Qué es un mapa** | `scss/abstracts/_variables.scss` | Se incorpora `$paleta`, un mapa con seis colores existentes. |
| **1.2. Consultar un mapa con `sass:map`** | `scss/abstracts/_variables.scss` | Se carga `@use 'sass:map';` para el aprendizaje del módulo. Las pruebas `@debug` se eliminan. |
| **1.3. Mapas anidados y `map.merge`** | `scss/abstracts/_variables.scss` | Se crea `$variantes-botones` con las claves `naranja`, `verde`, `azul` y sus mapas internos `fondo`/`hover`. La prueba `map.merge` no se conserva. |
| **2.1. Generar `:root` desde `$paleta`** | `scss/base/_general.scss` | Se reemplazan seis declaraciones manuales por un `@each` que genera las mismas seis propiedades CSS. |
| **2.2. Generar los tres botones desde `$variantes-botones`** | `scss/components/_buttons.scss` | Se reemplazan tres clases manuales por un `@each`, `map.get` y los mixins de la sesión 3. |
| **2.3. Utilidades CSS** | Sin cambio final | La demostración `.bg-*` se muestra pero no se añade al proyecto. |
| **3.1. `@if`, `@else if`, `@else`** | Ejemplo temporal; aplicación en `_functions.scss` y `_mixins.scss` | La prueba `@debug` se retira. Las condiciones reales se emplean en el cálculo y validación de contraste. |
| **3.2. `@for`** | Sin cambio final | Las clases `.mt-1` a `.mt-3` se generan para observarlas y se retiran. |
| **3.3. `@warn` y `@error`** | `scss/abstracts/_mixins.scss` | Las pruebas se retiran; queda un `@warn` real en `comprobar-contraste`. No se conserva ningún `@error`. |
| **4.1. `sass:math` y `sass:map`** | `_functions.scss`, `_mixins.scss`, `_buttons.scss` | Se reutiliza `math.div` y se incorpora `map.get`. |
| **4.2. `sass:list`** | Sin cambio final | Prueba con `list.length` y `list.nth`, eliminada después. |
| **4.3. `sass:color`** | `scss/abstracts/_functions.scss` | Se añade `@use 'sass:color';` para obtener canales RGB mediante `color.channel`. |
| **5.1. Luminancia y contraste** | `scss/abstracts/_functions.scss` | Se añaden `canal-lineal`, `luminancia` y `contraste`; se conserva `rem()` de la sesión 3. |
| **5.2. Mixin de validación** | `scss/abstracts/_mixins.scss` | Se añade `comprobar-contraste($fondo, $texto)` sin cambiar `estilo-boton`. |
| **5.3. Activar control en los botones** | `scss/components/_buttons.scss` | Dentro de `@each`, cada botón invoca `estilos.comprobar-contraste(...)`. |
| **5.4. Corregir los fondos** | `scss/abstracts/_variables.scss` | En el mapa de variantes se cambia solo el fondo naranja a `#B8450A` y el verde a `#207A39`. |
| **6. Ejercicio individual** | `scss/abstracts/_variables.scss` (temporal) | Se añade y comprueba la variante `morado` y después se elimina. El proyecto final tiene tres variantes. |

## 2. Qué archivos NO cambian

- `index.html`: mantiene las tres tarjetas y las clases `.boton-naranja`, `.boton-verde`, `.boton-azul`.
- `scss/main.scss`: conserva los cuatro `@use` de los parciales.
- `scss/layout/_grid.scss`: conserva el mixin `respond-up` de la sesión 3.
- `scss/components/_cards.scss`: conserva el mixin `card-surface`.
- `scss/abstracts/_index.scss`: ya exportaba `variables`, `mixins` y `functions` desde la sesión 3.
- `package.json`: conserva la configuración de Sass.

## 3. ANTES y DESPUÉS: cambios esenciales

### Apartado 2.1 — Variables CSS

**Antes** (`scss/base/_general.scss`):

```scss
:root {
  --navy: #{estilos.$navy};
  --orange: #{estilos.$orange};
  --green: #{estilos.$green};
  --surface: #{estilos.$surface};
  --white: #{estilos.$white};
  --text: #{estilos.$text};
}
```

**Después**:

```scss
:root {
  @each $nombre, $valor in estilos.$paleta {
    --#{$nombre}: #{$valor};
  }
}
```

### Apartado 2.2 — Botones

**Antes:** tres bloques independientes, `.boton-naranja`, `.boton-verde` y `.boton-azul`, con `@include estilos.estilo-boton(...)`.

**Después** (`scss/components/_buttons.scss`):

```scss
@each $nombre, $datos in estilos.$variantes-botones {
  .boton-#{$nombre} {
    @include estilos.estilo-boton(
      map.get($datos, 'fondo'),
      map.get($datos, 'hover')
    );
    @include estilos.focus-ring();

    @include estilos.comprobar-contraste(
      map.get($datos, 'fondo'),
      estilos.$white
    );
  }
}
```

**Importante:** `.boton` (la clase original) sigue existiendo y no se elimina.

### Apartado 5.4 — Colores finales del mapa

```scss
$variantes-botones: (
  'naranja': ('fondo': #B8450A, 'hover': $navy),
  'verde':   ('fondo': #207A39, 'hover': $navy),
  'azul':    ('fondo': $navy,   'hover': $orange)
);
```

No se cambian `$orange` ni `$green` globales: los bordes y otras partes de la página conservan los colores originales.

## 4. Comprobaciones de la sesión 4

1. Abre `index.html`: aparecen Baloncesto, Natación y Atletismo, sin nuevas tarjetas.
2. Comprueba que el navegador sigue recibiendo seis variables CSS (`--navy`, `--orange`, `--green`, `--surface`, `--white`, `--text`).
3. Busca `.boton-naranja`, `.boton-verde` y `.boton-azul` en `css/style.css`: se generan desde el mapa.
4. Comprueba los hovers: Baloncesto naranja oscuro → navy; Natación verde oscuro → navy; Atletismo navy → naranja.
5. Comprueba que no hay mensajes `@warn` de contraste para los fondos normales de los tres botones.
6. Comprueba que el CSS mantiene una columna por debajo de 780 px y tres a partir de 780 px.
7. Verifica que no quedan `@debug`, `@error`, `.mt-*`, `.bg-*` ni `.boton-morado` de las demostraciones.

### Contraste de los fondos normales con texto blanco

| Variante | Fondo anterior | Contraste anterior | Fondo final | Contraste final |
|---|---|---:|---|---:|
| Baloncesto | `#E8590C` | 3.58:1 | `#B8450A` | 5.39:1 |
| Natación | `#2FA84F` | 3.07:1 | `#207A39` | 5.38:1 |
| Atletismo | `#10243E` | 15.63:1 | `#10243E` | 15.63:1 |

**Alcance de la validación:** `comprobar-contraste` revisa el fondo normal con texto blanco. No comprueba automáticamente los estados `:hover` ni todos los demás elementos de la interfaz. En particular, el hover naranja original de Atletismo conserva su color de la sesión 3.

## 5. Cómo ejecutar el proyecto en Windows / VS Code

En PowerShell, desde la carpeta `ejemplo-sass`:

```powershell
npm.cmd install
.\node_modules\.bin\sass.cmd --watch scss/main.scss:css/style.css
```

Guarda cualquier cambio SCSS con `Ctrl+S` y recarga `index.html`. `css/style.css` es generado: **no lo edites manualmente**. Detén Sass con `Ctrl+C`.

El ZIP incluye `css/style.css` para poder abrir el HTML directamente. Si quieres comprobar que el CSS coincide exactamente con la salida de tu versión de Sass, ejecuta el comando anterior.

## 6. Estructura final

```text
ejemplo-sass/
├── index.html
├── scss/
│   ├── main.scss
│   ├── abstracts/
│   │   ├── _variables.scss       ← 1.1, 1.2, 1.3, 5.4
│   │   ├── _mixins.scss          ← 3.3, 5.2
│   │   ├── _functions.scss       ← 4.3, 5.1
│   │   └── _index.scss          ← sin cambios
│   ├── base/
│   │   └── _general.scss        ← 2.1
│   ├── layout/
│   │   └── _grid.scss           ← sin cambios
│   └── components/
│       ├── _cards.scss          ← sin cambios
│       └── _buttons.scss        ← 2.2, 5.3
├── css/
│   └── style.css
├── package.json
├── GUIA_APARTADOS_SESION_3.md
├── CAMBIOS_SESION_4.md           ← este archivo
└── LEEME.txt
```

**Continuidad:** este proyecto es el resultado final de la **sesión 4** y el punto de partida para la **sesión 5**.
