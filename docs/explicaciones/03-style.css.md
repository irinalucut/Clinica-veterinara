# 03 · `src/style.css`

## La lógica
Aquí se guardan los colores de las maquetas, **una sola vez y con nombre**. En las pantallas escribimos el nombre (`bg-accent`), no el código del color. Si mañana quieres otro verde, cambias una línea y cambia en toda la aplicación.

## Con qué se conecta
- **Lo carga** `main.js`.
- **Lo usan todos los componentes** en sus `class="…"`, aunque ninguno lo importe.

## Qué significa `#4f7d66`
Es un color escrito con seis cifras: dos de rojo, dos de verde y dos de azul. Van de `00` (nada) a `ff` (máximo). `#ffffff` es blanco y `#000000` negro.

## Línea por línea

```css
  1  @import "tailwindcss";
  2
  3  /* Colours and font of the mockups. Tailwind turns each --color-<name>
  4     into classes: bg-<name>, text-<name>, border-<name>. */
  5  @theme {
  6    --font-sans: Helvetica, Arial, sans-serif;
  7    --color-page: #edf3ee;
  8    --color-accent: #4f7d66;
  9    --color-accent-soft: #b7d3c4;
 10    --color-ink: #1e1e1e;
 11    --color-muted: #495057;
 12    --color-hint: #868e96;
 13    --color-line: #ced4da;
 14    --color-field: #adb5bd;
 15  }
```

- **Línea 1:** Carga Tailwind, el diccionario de clases.
- **Líneas 3–4:** Comentario. Explica que cada `--color-nombre` crea tres clases: `bg-nombre` (fondo), `text-nombre` (letra) y `border-nombre` (borde).
- **Línea 5:** Abre la zona donde personalizamos Tailwind.
- **Línea 6:** El tipo de letra. Se intenta Helvetica; si el ordenador no la tiene, Arial; si tampoco, cualquier letra sencilla (`sans-serif`).
- **Línea 7:** `page`: verde muy pálido, el fondo de la página.
- **Línea 8:** `accent`: verde oscuro, el color principal de los botones y enlaces.
- **Línea 9:** `accent-soft`: verde suave, para los círculos y etiquetas.
- **Línea 10:** `ink`: casi negro, el texto normal.
- **Línea 11:** `muted`: gris oscuro, el texto secundario.
- **Línea 12:** `hint`: gris medio, las ayudas.
- **Línea 13:** `line`: gris claro, los bordes de las tarjetas.
- **Línea 14:** `field`: gris, los bordes de los campos.
- **Línea 15:** Cierra la zona.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
