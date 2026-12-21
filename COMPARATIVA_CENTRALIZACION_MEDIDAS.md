# Refactorización profesional: medidas centralizadas

## Criterio

Una sola fuente de verdad para medidas de diseño: `scss/abstracts/_variables.scss`. Los componentes solo consumen tokens, y `rem()` transforma los valores en px a unidades rem. El punto de ruptura se mantiene en px. Los valores estructurales sin unidades, como `line-height` y número de columnas, también son configurables.

No se crean variables para constantes técnicas de la fórmula WCAG (0.2126, 0.7152, etc.), pues no son decisiones de diseño. Tampoco se convierten los porcentajes o el 0 de animaciones.

## Comprobación práctica

1. Cambia `$space-md: 20px` por `28px` en `_variables.scss`.
2. Guarda. El padding de tarjetas y contenedor, separación de grid y márgenes que usen ese token se recalculan sin tocar los componentes.
3. Cambia `$radius: 8px` por `16px`. Los botones, tarjetas y controles cambian su radio.
4. Cambia `$filter-gap: 10px` por `18px`. Solo cambia la separación entre filtros.
5. Restaura los valores originales.

## Comparación literal de archivos

Cada bloque muestra `-` antes y `+` después.

### `scss/abstracts/_variables.scss`

```diff
--- ANTES/scss/abstracts/_variables.scss
+++ DESPUES/scss/abstracts/_variables.scss
@@ -11,10 +11,33 @@
 );
 
 // Valores fuente en px: la conversión a rem se realiza al utilizarlos.
-$radius: 8px;
+// ESCALA DE MEDIDAS: aquí se cambian los valores, nunca en los componentes.
+$rem-base: 16px; // Debe coincidir con el tamaño raíz del navegador.
+$space-xs: 4px;
 $space-sm: 12px;
 $space-md: 20px;
-$bp-desktop: 780px; // Los puntos de ruptura permanecen en px.
+$space-lg: 28px;
+$radius: 8px;
+$border-width: 2px;
+$focus-width: 3px;
+$focus-offset: 3px;
+$container-width: 1100px;
+$bp-desktop: 780px; // Los breakpoints se expresan en px.
+
+// Medidas semánticas: no todo tiene que usar el mismo espacio.
+$filter-gap: 10px;
+$filter-padding-y: 11px;
+$filter-padding-x: 16px;
+$filter-lift: 2px;
+$filter-active-ring: 2px;
+$filter-transition: 180ms;
+$filter-animation: 280ms;
+$filter-entry-offset: 8px;
+$explorer-title-gap: 6px;
+$explorer-controls-margin: 16px;
+$line-height-body: 1.5;
+$grid-mobile-columns: 1;
+$grid-desktop-columns: 3;
 
 // Cada variante conserva un fondo accesible para texto blanco.
 $variantes-botones: (
```

### `scss/abstracts/_functions.scss`

```diff
--- ANTES/scss/abstracts/_functions.scss
+++ DESPUES/scss/abstracts/_functions.scss
@@ -1,8 +1,9 @@
 @use 'sass:math';
+@use 'variables' as v;
 @use 'sass:color'; // SESIÓN 4 · APARTADOS 4.3 y 5.1
 
 // SESIÓN 3 · APARTADO 3.1: función existente, se conserva.
-@function rem($px, $base: 16px) {
+@function rem($px, $base: v.$rem-base) {
   @return math.div($px, $base) * 1rem;
 }
 
```

### `scss/abstracts/_mixins.scss`

```diff
--- ANTES/scss/abstracts/_mixins.scss
+++ DESPUES/scss/abstracts/_mixins.scss
@@ -20,10 +20,10 @@
 }
 
 // Usamos var(--orange) para que el foco responda también al tema nocturno.
-@mixin focus-ring($color: var(--orange), $width: 3px) {
+@mixin focus-ring($color: var(--orange), $width: v.$focus-width) {
   &:focus-visible {
     outline: $width solid $color;
-    outline-offset: 3px;
+    outline-offset: funciones.rem(v.$focus-offset);
   }
 }
 
@@ -40,7 +40,7 @@
   cursor: pointer;
   font: inherit;
   font-weight: bold;
-  border: 2px solid var(--orange);
+  border: v.$border-width solid var(--orange);
   border-radius: funciones.rem(v.$radius);
   background-color: var(--white);
   color: var(--text);
```

### `scss/base/_general.scss`

```diff
--- ANTES/scss/base/_general.scss
+++ DESPUES/scss/base/_general.scss
@@ -15,7 +15,7 @@
   color: var(--text);
 }
 .contenedor {
-  max-width: estilos.rem(1100px); // Medida singular: no requiere token propio.
+  max-width: estilos.rem(estilos.$container-width);
   margin: 0 auto;
   padding: estilos.rem(estilos.$space-md);
 }
```

### `scss/layout/_grid.scss`

```diff
--- ANTES/scss/layout/_grid.scss
+++ DESPUES/scss/layout/_grid.scss
@@ -1,9 +1,9 @@
 @use '../abstracts' as estilos;
 .tarjetas {
   display: grid;
-  grid-template-columns: 1fr;
+  grid-template-columns: repeat(estilos.$grid-mobile-columns, 1fr);
   gap: estilos.rem(estilos.$space-md);
   @include estilos.respond-up {
-    grid-template-columns: repeat(3, 1fr);
+    grid-template-columns: repeat(estilos.$grid-desktop-columns, 1fr);
   }
 }
```

### `scss/components/_cards.scss`

```diff
--- ANTES/scss/components/_cards.scss
+++ DESPUES/scss/components/_cards.scss
@@ -3,7 +3,7 @@
 .tarjeta {
   // SESIÓN 3 · APARTADO 6: antes tres propiedades declaradas directamente.
   @include estilos.card-surface();
-  border: 2px solid var(--orange);
+  border: estilos.$border-width solid var(--orange);
   text-align: center;
 
   h2 {
@@ -11,7 +11,7 @@
   }
 
   p {
-    line-height: 1.5;
+    line-height: estilos.$line-height-body;
   }
 
   &:hover {
```

### `scss/components/_filters.scss`

```diff
--- ANTES/scss/components/_filters.scss
+++ DESPUES/scss/components/_filters.scss
@@ -1,26 +1,27 @@
 @use '../abstracts' as estilos;
 @use 'sass:map';
 
+// Los cambios de medidas se realizan únicamente en abstracts/_variables.scss.
 .explorador {
   margin-bottom: estilos.rem(estilos.$space-md);
   text-align: center;
-  h2 { color: var(--navy); margin-bottom: .35rem; }
-  p { line-height: 1.5; }
+  h2 { color: var(--navy); margin-bottom: estilos.rem(estilos.$explorer-title-gap); }
+  p { line-height: estilos.$line-height-body; }
 }
 .filtros {
   display: flex;
   flex-wrap: wrap;
   justify-content: center;
-  gap: .6rem;
-  margin: 1rem 0;
+  gap: estilos.rem(estilos.$filter-gap);
+  margin: estilos.rem(estilos.$explorer-controls-margin) 0;
 }
 .filtro {
   @include estilos.control-base;
-  padding: .7rem 1rem; // Medida específica del filtro: no se fuerza a un token.
-  transition: transform .18s ease, box-shadow .18s ease;
-  &:hover { transform: translateY(-2px); }
+  padding: estilos.rem(estilos.$filter-padding-y) estilos.rem(estilos.$filter-padding-x);
+  transition: transform estilos.$filter-transition ease, box-shadow estilos.$filter-transition ease;
+  &:hover { transform: translateY(-#{estilos.rem(estilos.$filter-lift)}); }
   @include estilos.focus-ring(var(--green));
-  &[aria-pressed='true'] { box-shadow: 0 0 0 2px var(--green); }
+  &[aria-pressed='true'] { box-shadow: 0 0 0 estilos.$filter-active-ring var(--green); }
 }
 @each $nombre, $datos in estilos.$categorias-deportes {
   .filtro-#{$nombre}[aria-pressed='true'] {
@@ -32,9 +33,9 @@
 }
 .contador-resultados { font-weight: bold; color: var(--text); }
 .tarjeta[hidden] { display: none; }
-.tarjeta { animation: aparecer .28s ease both; }
+.tarjeta { animation: aparecer estilos.$filter-animation ease both; }
 @keyframes aparecer {
-  from { opacity: 0; transform: translateY(8px); }
+  from { opacity: 0; transform: translateY(estilos.rem(estilos.$filter-entry-offset)); }
   to { opacity: 1; transform: translateY(0); }
 }
 @media (prefers-reduced-motion: reduce) {
```
