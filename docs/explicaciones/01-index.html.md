# 01 · `index.html`

## La lógica
Es la **única** página HTML del proyecto. Está casi vacía a propósito: solo tiene una caja llamada `app`. Vue rellena esa caja con toda la aplicación. Piensa en un marco de fotos vacío: Vue pone la foto.

Cuando cambias de pantalla, no se abre otra página. Sigue siendo esta, y Vue cambia lo que hay dentro de la caja.

## Con qué se conecta
- **Pone en marcha a** `src/main.js` (línea 11).
- **Ofrece** la caja `app` (línea 10), que `main.js` busca por su nombre.

## Línea por línea

```html
  1  <!doctype html>
  2  <html lang="ro">
  3    <head>
  4      <meta charset="UTF-8" />
  5      <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
  6      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  7      <title>Clinica Veterinară</title>
  8    </head>
```

- **Línea 1:** Le dice al navegador que el documento es HTML moderno.
- **Línea 2:** Empieza la página. `lang="ro"` indica que el texto está en rumano; así el navegador no ofrece traducirla mal.
- **Línea 3:** Empieza la cabeza: información sobre la página que no se ve dentro de ella.
- **Línea 4:** `UTF-8` es la forma de guardar las letras. Sin esto, `ă`, `ș` o `ț` podrían salir como símbolos raros.
- **Línea 5:** El icono pequeño de la pestaña del navegador. `href` es la dirección del fichero.
- **Línea 6:** Le dice al móvil que use su ancho real. Sin esta línea, el móvil mostraría la página diminuta, como si fuera un ordenador.
- **Línea 7:** El título que aparece en la pestaña.
- **Línea 8:** Termina la cabeza.

```html
  9    <body>
 10      <div id="app"></div>
 11      <script type="module" src="/src/main.js"></script>
 12    </body>
 13  </html>
```

- **Línea 9:** Empieza el cuerpo: lo que sí se ve.
- **Línea 10:** La caja vacía. `id="app"` es su nombre. Aquí dentro pondrá Vue todo.
- **Línea 11:** Carga y ejecuta nuestro JavaScript. `type="module"` permite que ese fichero use `import`.
- **Líneas 12–13:** Terminan el cuerpo y la página.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
