# Sesión puente — Refactorización de Sass

Proyecto de partida: última versión de la sesión 4 con tema nocturno, filtros y contador.

## Antes de empezar

1. Abre la carpeta `ejemplo-sass-refactorizado` en VS Code.
2. Ejecuta `npm.cmd install` (requiere conexión a internet).
3. Ejecuta `npm.cmd run watch` o el comando completo:

```powershell
.\node_modules\.bin\sass.cmd --watch --style=expanded --no-source-map scss/main.scss:css/style.css
```

4. Abre `index.html` después de compilar. **El CSS no viene generado**: evita confundir una vista previa escrita a mano con el resultado del compilador.

## Material para comparar

- `COMPARATIVA_ANTES_DESPUES.md`: diferencias reales por archivo.
- `comparacion/ANTES/`: copias intactas de los archivos modificados de la sesión 4.
- El resto de archivos no se ha modificado salvo `package.json` y la retirada del CSS de vista previa.

## Lista de pruebas

- Se muestran Baloncesto, Natación y Atletismo.
- Cada filtro muestra la tarjeta correcta; el contador se actualiza.
- El tema nocturno cambia fondo, tarjetas y texto y puede desactivarse.
- Los botones conservan sus colores; el hover azul se oscurece para mejorar contraste.
- Con Tab se ven los indicadores de foco; con movimiento reducido se desactivan las animaciones.
- En el CSS generado no hay una clase `.boton` genérica que no se utilice.

## Limitación de verificación

En este entorno no se ha podido instalar/ejecutar Dart Sass por falta de acceso a npm. El SCSS se ha revisado estáticamente, pero la compilación y las pruebas de navegador deben realizarse en el equipo de clase.

## Centralización final de medidas

Consulta `COMPARATIVA_CENTRALIZACION_MEDIDAS.md` y `comparacion/ANTES_CENTRALIZACION/`.
Para cambiar medidas de diseño, modifica exclusivamente `scss/abstracts/_variables.scss`.
La función `rem()` toma su base de `$rem-base`. No cambies ese valor sin sincronizar el tamaño raíz real.
