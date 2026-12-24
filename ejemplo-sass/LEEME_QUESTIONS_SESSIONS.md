# Respuestas a las preguntas de Sass (`ejemplo-sass`)

Aquí tienes las respuestas a las preguntas de las prácticas de **Diseño de Interfaces Web** de las 4 Sesiones

## 1. Guía práctica: Sass desde cero

* **Pregunta inicial:** *Si CSS ya tiene `:root`, variables y anidamiento, ¿para qué necesitamos Sass?*
  * **Respuesta:** Css nativo ya tiene variables y anidamiento pero Sass nos el la forma de trabajar de forma estructurada para generar un css final. Con Sass podemos crear bloques reutilizables con parámetros (`@mixin`), hacer cálculos matemáticos o de color con funciones (`@function`), guardar listas de datos en mapas, usar bucles (`@each`, `@for`) y dividir el proyecto en archivos pequeños (`@use` y `@forward`) para no repetir tanto código.

### Minireto individual (`$radius`)

* **Cuestión:** *Cambia temporalmente `$radius` de `0.5rem` a `1rem` y explica por qué ese valor se utiliza directamente como variable Sass y no necesita estar en `:root`.*
  * **Respuesta:** Porque el redondeo de las esquinas (`$radius`) es un valor fijo del diseño que no va a cambiar mientras el usuario navega por la web. Como no se modifica, basta con que Sass lo sustituya al compilar y así no llenamos `:root` de variables innecesarias.

## 2. Sesión 2: Sass — Anidamiento, parciales, `@use` y `@forward`

### Cierre 2 · Puesta en común

1. **¿Qué significa `&`?**
   * Sirve para hacer referencia al selector padre cuando estamos anidando reglas.
2. **¿Por qué un parcial comienza por `_`?**
   * El guion bajo delante del nombre le dice a Sass que ese archivo es solo un trozo de código y que no tiene que compilarlo en un archivo css, sino esperar a que lo importemos desde `main.scss` u otro archivo.
3. **¿Qué diferencia hay entre `@use` y `@forward`?**
   * `@use` sirve para traer e importar variables o mixins de otro archivo y usarlos en el archivo donde estamos trabajando.
   * `@forward` sirve para reexportar archivos hacia afuera se usa en _index.scss para que otros archivos puedan cargar todo junto desde un mismo sitio, pero sin usarlos dentro de ese mismo archivo.
4. **¿Para qué sirve `_index.scss`?**
   * Funciona como una puerta de entrada o índice de la carpeta. Une todos los @forward de variables, mixins y funciones para que luego,solo tengamos que hacer un único @use.
5. **¿Por qué un parcial tiene su propio `@use`?**
   * Porque en Sass moderno las importaciones no se heredan. Si un archivo necesita una variable o un mixin, tiene que declararlo arriba con su propio `@use` para poder compilar sin errores.
6. **¿Qué significa el alias `estilos`?**
   * Es el nombre corto  que le ponemos al importar (@use '../abstracts' as estilos;). Nos obliga a escribir estilos.$orange o estilos.estilo-boton(...), lo que viene muy bien para saber de dónde sale cada cosa y evitar que choquen nombres repetidos.

## 3. Sesión 3: Sass — Mixins, funciones y `@extend`

### Cierre 3 · Puesta en común

1. **¿Qué es un parámetro?**
   * Es el nombre de la variable que ponemos entre paréntesis
2. **¿Qué es un argumento?**
   * Es el valor real que le pasamos al mixin cuando lo llamamos con @include (por ejemplo, estilos.$orange en @include estilos.estilo-boton(estilos.$orange)).
3. **¿Qué diferencia hay entre parámetro obligatorio y opcional?**
   * El obligatorio no tiene ningún valor asignado en el mixin
   * El opcional lleva un valor por defecto escrito con dos puntos
4. **¿Por qué Atletismo ya no necesita un &:hover especial?**
   * Porque modificamos el mixin para que acepte un segundo parámetro.
5. **¿Qué hace @content?**
   * Es una etiqueta que se pone dentro de un mixin ( para dejar un espacio libre donde Sass meterá todo el bloque de estilos CSS que escribamos entre llaves { } al hacer @include.
6. **¿Qué devuelve una función?**
   * Una @function  hace una operación y devuelve un único valor
7. **¿Cuándo conviene @extend?**
   * Conviene cuando tenemos varios selectores que comparten exactamente las mismas propiedades fijas sin parámetros usando un `%placeholder`. Lo bueno de `@extend` es que en el CSS final junta los selectores separados por comas en lugar de repetir las mismas líneas de código una y otra vez.

## 4. Sesión 4: Sass — Mapas, bucles, condiciones y módulos

### Bloque 2B.7

1. **¿Por qué usamos el mismo conjunto de claves en los dos mapas ($paleta y $tema-nocturno)?**
   * Para que al recorrerlos se generen exactamente las **mismas variables CSS** (`--navy`, `--orange`, `--green`, `--surface`, `--white`, `--text`).
2. **¿Qué genera Sass a partir de @each?**
   * Recorre cada pareja de clave y valor del mapa mientras compila y escribe por nosotros las propiedades personalizadas CSS
3. **¿Qué modifica realmente JavaScript?**
   * JavaScript no modifica nada, lo único que hace al pulsar el botón es poner o quitar la clase tema-nocturno en el body**
4. **¿Por qué los tres botones de las tarjetas no cambian necesariamente de color?**
   * Porque sus colores vienen del mapa $variantes-botones y el mixin estilo-boton los compila directamente como valores hexadecimales , en lugar de usar variables CSS.
5. **¿Qué ventaja tiene mantener un solo conjunto de reglas para ambos temas?**
   * Que no tenemos que duplicar todo el código CSS de las tarjetas. Con un solo bloque de estilos que lee variables CSS, basta con cambiar el valor de esas variables.

* *[![alt text](./assets/modoClaro.png)]*
* *[![alt text](./assets/modoOscuro.png)]*
  
* **Justificación de colores:** Para el modo nocturno he elegido fondos oscuros en tonos azul marino muy profundos (`#101827` para el fondo general y `#1D2A3D` para las tarjetas) porque cansan menos la vista que el negro puro y mantienen la estética deportiva de la web. Para los textos y acentos he usado tonos claros y suaves (`#E5EAF2`, `#EAF2FF`, `#FFB074` y `#72D99A`) para asegurar que se lean bien y haya buen contraste sobre el fondo oscuro.

### Bloque 2C.10 · Reto de personalización y reflexión (Filtros deportivos)

1. **¿Por qué el bucle @each genera estilos, pero no filtra las tarjetas?**
   * Porque Sass solo actúa antes de abrir la página y lo que entrega al navegador es CSS estático. Filtrar tarjetas requiere detectar los clics del usuario en tiempo real y ocultar elementos, y eso solo lo puede hacer JavaScript en el navegador.
2. **¿Qué diferencia existe entre una variable Sass y una variable CSS?**
   * La variable Sasssolo existe mientras programamos
   * La variable CSS sí llega al navegador
3. **¿Qué ganamos al separar _filters.scss de app.js?**
   * Separamos cada parte según su función
4. **¿Qué parte habría que modificar si añadimos otro deporte de equipo?**
   * **Solo el archivo index.html, añadiendo una nueva etiqueta con su contenido. No hace falta tocar ni Sass ni JavaScript, porque los estilos ya existen y el script cuenta y filtra todas las tarjetas automáticamente.

### Bloque 6 · Ejercicio individual: ampliar el mapa sin romper el HTML

* **Cuestión:** *Añade una cuarta variante `morado` a `$variantes-botones`, comprueba que se genera `.boton-morado`, elimínala y explica qué instrucción ha generado la clase.*
  * **Respuesta:** La clase `.boton-morado` la ha generado el bucle `@each $nombre, $datos in estilos.$variantes-botones` que tenemos en `scss/components/_buttons.scss`. Al recorrer el mapa, la interpolación `.boton-#{$nombre}` coge la clave `'morado'` y crea la regla `.boton-morado` aplicando sus colores con `map.get`.

### Cierre · Comprueba lo aprendido y prepara la sesión 5

1. **¿En qué se diferencian un mapa y una variable?**
   * Una **variable** guarda un único dato suelto (como `$navy: #10243E;`), mientras que un **mapa** permite agrupar varios datos relacionados en parejas de **clave y valor**
2. **¿Qué aporta `@each`?**
   * Nos ahorra tener que escribir reglas CSS repetidas
3. **¿Por qué escribimos `.boton-#{$nombre}`?**
   * tenemos que usar la interpolación `#{...}` para que Sass escriba el texto limpio (por ejemplo `naranja`) y lo pegue al nombre del selector.
4. **¿Qué diferencia hay entre `@warn` y `@error`?**
   * `@warn` saca un **aviso** por la terminal para informarnos de algo
   * `@error` **para la compilación en seco** y no genera el CSS hasta que arreglemos el problema.
5. **¿Por qué oscurecimos los fondos de los botones, pero no cambiamos `$orange` y `$green` globales?**
   * Porque `$orange` y `$green` globales se usan en otros sitios de la web  donde sí se ven bien
  