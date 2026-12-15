# 17 · `src/components/StatusBadge.vue`

## La lógica
Es la etiqueta de color del estado de una cita. En los datos, el estado es una palabra interna, como `in_desfasurare`. Este fichero la traduce a un texto bonito, «În desfășurare», y a unos colores.

Si mañana hay un estado nuevo, basta con añadir una línea aquí.

## Con qué se conecta
- **La usa** `AppointmentRow.vue`, que le da el `status`.
- No usa ningún otro fichero ni avisa de nada. Es el componente más sencillo: perfecto para explicar las props en el oral.

## Línea por línea

```vue
  1  <script setup>
  2  defineProps({ status: { type: String, required: true } })
  3
  4  // Text and colours (from the mockups) of each status in the data
  5  const statusuri = {
  6    ceruta: { text: "Cerută", culori: "border-field bg-white text-muted" },
  7    confirmata: { text: "Confirmată", culori: "border-accent-soft bg-accent-soft text-ink" },
  8    sosit: { text: "Sosit", culori: "border-accent bg-accent text-white" },
  9    in_desfasurare: { text: "În desfășurare", culori: "border-accent bg-white text-accent" },
 10    finalizata: { text: "Finalizată", culori: "border-page bg-page text-muted" },
 11    anulata: { text: "Anulată", culori: "border-page bg-page text-hint line-through" },
 12  }
 13  </script>
```

- **Línea 1:** Empieza el JavaScript.
- **Línea 2:** Declara que recibe `status`, un texto obligatorio.
- **Línea 4:** Comentario: texto y colores de cada estado, sacados de las maquetas.
- **Línea 5:** Empieza el diccionario. Cada estado tiene dentro otra ficha con `text` y `culori`.
- **Línea 6:** Pedida: blanca con borde gris.
- **Línea 7:** Confirmada: verde suave.
- **Línea 8:** Ha llegado: verde oscuro con letra blanca, la que más destaca.
- **Línea 9:** En curso: blanca con borde y letra verdes.
- **Línea 10:** Terminada: fondo pálido, para que no llame la atención.
- **Línea 11:** Anulada: igual de discreta y tachada (`line-through`).
- **Líneas 12–13:** Cierran el diccionario y el JavaScript.

```vue
 15  <template>
 16    <span class="rounded-full border px-3 py-0.5 text-[13px] whitespace-nowrap" :class="statusuri[status].culori">
 17      {{ statusuri[status].text }}
 18    </span>
 19  </template>
```

- **Línea 15:** Empieza la parte visual.
- **Línea 16:** `class` tiene lo que nunca cambia: forma de cápsula y letra pequeña. `:class` añade los colores. `statusuri[status]` busca en el diccionario: si `status` es `"sosit"`, encuentra la línea 8, y `.culori` coge sus colores.
- **Línea 17:** Lo mismo, pero coge el texto: «Sosit».
- **Líneas 18–19:** Cierran la etiqueta y la parte visual.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
