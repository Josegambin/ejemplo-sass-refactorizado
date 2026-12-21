# Refactorización guiada — comparación real antes/después

Origen: ZIP de la sesión 4 «Explora Sports: filtros y temas».
Los bloques de diff indican `-` código anterior y `+` código nuevo.

## Decisiones importantes

- La paleta Sass es la fuente única para los colores base. Las variables CSS se mantienen porque permiten el modo nocturno en el navegador.
- Las medidas compartidas se guardan en px y se convierten a rem al usarlas. Los breakpoints permanecen en px.
- No se extraen todos los números a variables: solo los valores compartidos o que tienen significado de diseño.
- El mixin control-base elimina duplicación entre filtros y selector de tema, sin fusionar sus comportamientos diferentes.
- El hover del botón azul pasa de #E8590C a #B8450A por contraste con el texto blanco. Es un cambio visual deliberado y documentado.
- Se conservan las tres tarjetas, los filtros, el contador y el cambio de tema.
- El CSS anterior era una vista previa no compilada. Se retira para no confundirla con la salida real de Sass.

## scss/abstracts/_variables.scss

Un mapa para los colores y tokens de medida en píxeles

```diff
--- ANTES/scss/abstracts/_variables.scss
+++ DESPUES/scss/abstracts/_variables.scss
@@ -1,37 +1,30 @@
-@use 'sass:map'; // SESIÓN 4 · APARTADO 1.2: módulo para consultar mapas.
+@use 'sass:map';
 
-// SESIONES 1–3: variables originales, conservadas.
-$navy: #10243E;
-$orange: #E8590C;
-$green: #2FA84F;
-$surface: #F4F6F8;
-$white: #FFFFFF;
-$text: #243247;
-
-$radius: 0.5rem;
-$space-md: 1.25rem;
-$bp-desktop: 780px;
-
-// SESIÓN 4 · APARTADO 1.1: mapa con los seis colores del proyecto.
+// CONFIGURACIÓN ÚNICA DE COLORES. No duplicamos $navy, $orange, etc.
 $paleta: (
-  'navy': $navy,
-  'orange': $orange,
-  'green': $green,
-  'surface': $surface,
-  'white': $white,
-  'text': $text
+  'navy': #10243E,
+  'orange': #E8590C,
+  'green': #2FA84F,
+  'surface': #F4F6F8,
+  'white': #FFFFFF,
+  'text': #243247
 );
 
-// SESIÓN 4 · APARTADO 1.3: mapa anidado con las tres variantes.
-// APARTADO 5.4: solo se oscurecen los fondos naranja y verde
-// para que el texto blanco alcance contraste >= 4.5:1.
+// Valores fuente en px: la conversión a rem se realiza al utilizarlos.
+$radius: 8px;
+$space-sm: 12px;
+$space-md: 20px;
+$bp-desktop: 780px; // Los puntos de ruptura permanecen en px.
+
+// Cada variante conserva un fondo accesible para texto blanco.
 $variantes-botones: (
-  'naranja': ('fondo': #B8450A, 'hover': $navy),
-  'verde':   ('fondo': #207A39, 'hover': $navy),
-  'azul':    ('fondo': $navy,   'hover': $orange)
+  'naranja': ('fondo': #B8450A, 'hover': map.get($paleta, 'navy')),
+  'verde': ('fondo': #207A39, 'hover': map.get($paleta, 'navy')),
+  // Antes: hover #E8590C (contraste insuficiente con texto blanco).
+  'azul': ('fondo': map.get($paleta, 'navy'), 'hover': #B8450A)
 );
 
-// SESIÓN 4 · BLOQUE 2B: segundo tema, sin alterar $paleta.
+// Conservamos el tema nocturno como mapa separado: tiene otra finalidad.
 $tema-nocturno: (
   'navy': #EAF2FF,
   'orange': #FFB074,
@@ -41,10 +34,9 @@
   'text': #E5EAF2
 );
 
-// SESIÓN 4 · BLOQUE 2C: categorías para filtros.
-// Los nombres de las claves coinciden con los valores data-categoria del HTML.
+// La categoría comparte los fondos de los botones, sin repetir hexadecimales.
 $categorias-deportes: (
-  'equipo': ('color': #B8450A, 'texto': #FFFFFF),
-  'acuaticos': ('color': #207A39, 'texto': #FFFFFF),
-  'individuales': ('color': #10243E, 'texto': #FFFFFF)
+  'equipo': ('color': map.get(map.get($variantes-botones, 'naranja'), 'fondo'), 'texto': map.get($paleta, 'white')),
+  'acuaticos': ('color': map.get(map.get($variantes-botones, 'verde'), 'fondo'), 'texto': map.get($paleta, 'white')),
+  'individuales': ('color': map.get(map.get($variantes-botones, 'azul'), 'fondo'), 'texto': map.get($paleta, 'white'))
 );
```

## scss/abstracts/_mixins.scss

Mixins con configuración centralizada y control compartido

```diff
--- ANTES/scss/abstracts/_mixins.scss
+++ DESPUES/scss/abstracts/_mixins.scss
@@ -1,51 +1,54 @@
+@use 'sass:map';
+@use 'sass:math';
 @use 'variables' as v;
-@use 'functions' as funciones; // SESIÓN 4 · APARTADO 5.2
-@use 'sass:math'; // SESIÓN 4 · APARTADO 5.2
+@use 'functions' as funciones;
 
-// SESIÓN 3 · APARTADOS 1.2 Y 1.3
-// Segundo parámetro con valor por defecto: hover navy salvo que se indique otro.
-@mixin estilo-boton($color, $color-hover: #10243E) {
+// Los colores se consultan en la paleta y las medidas se convierten a rem.
+@mixin estilo-boton($color, $color-hover: map.get(v.$paleta, 'navy')) {
   display: inline-block;
   background-color: $color;
-  color: white;
-  padding: 12px 20px;
-  border-radius: 8px;
+  color: map.get(v.$paleta, 'white');
+  padding: funciones.rem(v.$space-sm) funciones.rem(v.$space-md);
+  border-radius: funciones.rem(v.$radius);
   text-decoration: none;
 
-  &:hover {
-    background-color: $color-hover;
-  }
+  &:hover { background-color: $color-hover; }
 }
 
-// SESIÓN 3 · APARTADO 2.1
-// @content inserta aquí las reglas aportadas desde el @include.
 @mixin respond-up($bp: v.$bp-desktop) {
-  @media (min-width: $bp) {
-    @content;
-  }
+  @media (min-width: $bp) { @content; }
 }
 
-// SESIÓN 3 · APARTADO 5.1
-@mixin focus-ring($color: #E8590C, $width: 3px) {
+// Usamos var(--orange) para que el foco responda también al tema nocturno.
+@mixin focus-ring($color: var(--orange), $width: 3px) {
   &:focus-visible {
     outline: $width solid $color;
     outline-offset: 3px;
   }
 }
 
-// SESIÓN 3 · APARTADO 6 (EJERCICIO INDIVIDUAL)
-@mixin card-surface($bg: var(--white), $radius: 0.5rem) {
+// Se conserva el parámetro opcional $radius para permitir personalizaciones.
+@mixin card-surface($bg: var(--white), $radius: v.$radius) {
   background-color: $bg;
-  border-radius: $radius;
-  padding: 1.25rem;
+  border-radius: funciones.rem($radius);
+  padding: funciones.rem(v.$space-md);
 }
 
+// Propiedades comunes de dos controles reales: filtros y selector de tema.
+// No metemos aquí diferencias como padding, hover o estados activos.
+@mixin control-base {
+  cursor: pointer;
+  font: inherit;
+  font-weight: bold;
+  border: 2px solid var(--orange);
+  border-radius: funciones.rem(v.$radius);
+  background-color: var(--white);
+  color: var(--text);
+}
 
-// SESIÓN 4 · APARTADO 5.2: comprobación de contraste AA
-// para texto normal. @warn informa sin detener la compilación.
-@mixin comprobar-contraste($fondo, $texto: #FFFFFF) {
+// Esta comprobación avisa al compilar, pero no crea propiedades CSS.
+@mixin comprobar-contraste($fondo, $texto: map.get(v.$paleta, 'white')) {
   $ratio: funciones.contraste($fondo, $texto);
-
   @if $ratio < 4.5 {
     @warn 'Contraste insuficiente: '
       + math.div(math.round($ratio * 100), 100)
```

## scss/base/_general.scss

Convertir a rem al utilizar los tokens

```diff
--- ANTES/scss/base/_general.scss
+++ DESPUES/scss/base/_general.scss
@@ -1,37 +1,26 @@
 @use '../abstracts' as estilos;
 
-// SESIÓN 4 · APARTADO 2.1: las seis variables CSS
-// se generan automáticamente desde el mapa $paleta.
+// Las propiedades CSS cambian en tiempo de ejecución; el mapa Sass no.
 :root {
   @each $nombre, $valor in estilos.$paleta {
     --#{$nombre}: #{$valor};
   }
 }
 
-// Resto de estilos generales: conservados de las sesiones anteriores.
-* {
-  box-sizing: border-box;
-}
-
+* { box-sizing: border-box; }
 body {
   margin: 0;
   font-family: Arial, sans-serif;
   background-color: var(--surface);
   color: var(--text);
 }
+.contenedor {
+  max-width: estilos.rem(1100px); // Medida singular: no requiere token propio.
+  margin: 0 auto;
+  padding: estilos.rem(estilos.$space-md);
+}
+h1 { color: var(--navy); text-align: center; }
 
-.contenedor {
-  max-width: estilos.rem(1100px);
-  margin: 0 auto;
-  padding: estilos.$space-md;
-}
-
-h1 {
-  color: var(--navy);
-  text-align: center;
-}
-
-// SESIÓN 4 · BLOQUE 2B: CSS custom properties para el modo nocturno.
 body.tema-nocturno {
   @each $nombre, $valor in estilos.$tema-nocturno {
     --#{$nombre}: #{$valor};
```

## scss/layout/_grid.scss

Reutilizar el espaciado en la cuadrícula

```diff
--- ANTES/scss/layout/_grid.scss
+++ DESPUES/scss/layout/_grid.scss
@@ -1,11 +1,8 @@
 @use '../abstracts' as estilos;
-
 .tarjetas {
   display: grid;
   grid-template-columns: 1fr;
-  gap: estilos.$space-md;
-
-  // SESIÓN 3 · APARTADO 2.2: antes @media (min-width: estilos.$bp-desktop).
+  gap: estilos.rem(estilos.$space-md);
   @include estilos.respond-up {
     grid-template-columns: repeat(3, 1fr);
   }
```

## scss/components/_buttons.scss

Eliminar argumentos redundantes y comprobar el hover

```diff
--- ANTES/scss/components/_buttons.scss
+++ DESPUES/scss/components/_buttons.scss
@@ -1,8 +1,8 @@
 @use '../abstracts' as estilos;
-@use 'sass:map'; // SESIÓN 4 · APARTADO 2.2
+@use 'sass:map';
 
-// SESIÓN 4 · APARTADO 2.2: @each genera las clases
-// .boton-naranja, .boton-verde y .boton-azul sin cambiar index.html.
+// Una sola plantilla genera las tres clases realmente usadas en index.html.
+// La antigua clase .boton no se recupera: no aparece en el HTML.
 @each $nombre, $datos in estilos.$variantes-botones {
   .boton-#{$nombre} {
     @include estilos.estilo-boton(
@@ -10,12 +10,8 @@
       map.get($datos, 'hover')
     );
     @include estilos.focus-ring();
-
-    // SESIÓN 4 · APARTADO 5.3:
-    // verifica el contraste del fondo normal con texto blanco.
-    @include estilos.comprobar-contraste(
-      map.get($datos, 'fondo'),
-      estilos.$white
-    );
+    @include estilos.comprobar-contraste(map.get($datos, 'fondo'));
+    // También comprobamos el fondo hover, antes ignorado.
+    @include estilos.comprobar-contraste(map.get($datos, 'hover'));
   }
 }
```

## scss/components/_theme-switch.scss

Reutilizar control-base y tokens

```diff
--- ANTES/scss/components/_theme-switch.scss
+++ DESPUES/scss/components/_theme-switch.scss
@@ -1,21 +1,12 @@
 @use '../abstracts' as estilos;
-
 .controles-tema {
   display: flex;
   justify-content: center;
-  margin-bottom: estilos.$space-md;
+  margin-bottom: estilos.rem(estilos.$space-md);
 }
-
 .selector-tema {
-  cursor: pointer;
-  padding: 0.75rem 1.25rem;
-  border: 2px solid var(--orange);
-  border-radius: estilos.$radius;
-  background-color: var(--white);
-  color: var(--text);
-  font: inherit;
-  font-weight: bold;
-
+  @include estilos.control-base;
+  padding: estilos.rem(estilos.$space-sm) estilos.rem(estilos.$space-md);
   &:hover { border-color: var(--green); }
   @include estilos.focus-ring();
 }
```

## scss/components/_filters.scss

Reutilizar control-base y focus-ring

```diff
--- ANTES/scss/components/_filters.scss
+++ DESPUES/scss/components/_filters.scss
@@ -1,14 +1,12 @@
 @use '../abstracts' as estilos;
 @use 'sass:map';
 
-// SESIÓN 4 · BLOQUE 2C: nueva zona de filtros.
 .explorador {
-  margin-bottom: estilos.$space-md;
+  margin-bottom: estilos.rem(estilos.$space-md);
   text-align: center;
   h2 { color: var(--navy); margin-bottom: .35rem; }
   p { line-height: 1.5; }
 }
-
 .filtros {
   display: flex;
   flex-wrap: wrap;
@@ -16,39 +14,25 @@
   gap: .6rem;
   margin: 1rem 0;
 }
-
 .filtro {
-  cursor: pointer;
-  font: inherit;
-  font-weight: bold;
-  padding: .7rem 1rem;
-  border-radius: estilos.$radius;
-  border: 2px solid var(--orange);
-  background-color: var(--white);
-  color: var(--text);
+  @include estilos.control-base;
+  padding: .7rem 1rem; // Medida específica del filtro: no se fuerza a un token.
   transition: transform .18s ease, box-shadow .18s ease;
   &:hover { transform: translateY(-2px); }
-  &:focus-visible { outline: 3px solid var(--green); outline-offset: 3px; }
+  @include estilos.focus-ring(var(--green));
   &[aria-pressed='true'] { box-shadow: 0 0 0 2px var(--green); }
 }
-
-// Sass genera las tres variantes de categoría automáticamente.
 @each $nombre, $datos in estilos.$categorias-deportes {
   .filtro-#{$nombre}[aria-pressed='true'] {
     background-color: map.get($datos, 'color');
     color: map.get($datos, 'texto');
     border-color: map.get($datos, 'color');
+    @include estilos.comprobar-contraste(map.get($datos, 'color'), map.get($datos, 'texto'));
   }
 }
-
 .contador-resultados { font-weight: bold; color: var(--text); }
-
-// La propiedad hidden del HTML debe prevalecer sobre cualquier display.
 .tarjeta[hidden] { display: none; }
-
-.tarjeta {
-  animation: aparecer .28s ease both;
-}
+.tarjeta { animation: aparecer .28s ease both; }
 @keyframes aparecer {
   from { opacity: 0; transform: translateY(8px); }
   to { opacity: 1; transform: translateY(0); }
```
