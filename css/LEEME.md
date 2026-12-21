# CSS pendiente de compilación

No incluimos un CSS editado a mano: este archivo debe generarlo Sass a partir de `scss/main.scss`.

En PowerShell, dentro de la carpeta del proyecto:

```powershell
npm.cmd install
.\node_modules\.bin\sass.cmd --watch --style=expanded --no-source-map scss/main.scss:css/style.css
```

Después abre `index.html`. **Antes de compilar no se verá correctamente**, porque `css/style.css` todavía no existe.
