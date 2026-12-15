# 12 · `src/components/AnimalCard.vue`

## La lógica
Es la tarjeta de **un** animal. Muestra sus datos y calcula dos cosas que no están guardadas:

- **La edad.** Guardamos la fecha de nacimiento, porque la edad cambia sola cada año.
- **La próxima visita.** Se busca entre las citas.

## Con qué se conecta
- **La usa** `AnimaleleMele.vue`, que le da un animal y todas las citas.
- **Usa** cuatro funciones de `timp.js`.
- **Avisa** `programeaza` cuando pulsas «Programare nouă».

## Línea por línea

### Lo que recibe

```vue
  1  <script setup>
  2  import { azi, oraAcum, inData, dataScurta } from "../utils/timp.js"
  3
  4  const props = defineProps({
  5    animal: { type: Object, required: true },
  6    programari: { type: Array, required: true },
  7  })
  8  const emit = defineEmits(["programeaza"])
```

- **Línea 1:** Empieza el JavaScript.
- **Línea 2:** Trae las herramientas de fechas.
- **Línea 4:** Declara lo que recibe. Se guarda en `props` porque el JavaScript de abajo lo necesita.
- **Línea 5:** El animal: una ficha obligatoria.
- **Línea 6:** Las citas: una lista obligatoria.
- **Línea 7:** Cierra la declaración.
- **Línea 8:** Declara el aviso que puede dar.

### La edad

```vue
 10  function varsta() {
 11    const nascut = inData(props.animal.data_nasterii)
 12    const acum = new Date()
 13    let ani = acum.getFullYear() - nascut.getFullYear()
 14    // The birthday has not come yet this year: one year less
 15    const ziDeNastere = new Date(acum.getFullYear(), nascut.getMonth(), nascut.getDate())
 16    if (acum < ziDeNastere) ani--
 17    if (ani === 0) return "sub 1 an"
 18    return ani === 1 ? "1 an" : `${ani} ani`
 19  }
```

- **Línea 10:** Empieza la función.
- **Línea 11:** Convierte la fecha de nacimiento en un `Date`.
- **Línea 12:** El momento actual.
- **Línea 13:** Resta los años: 2026 − 2020 = 6. Usa `let` porque quizá haya que corregirlo.
- **Línea 14:** Comentario: si el cumpleaños no ha llegado, un año menos.
- **Línea 15:** Calcula el cumpleaños de **este** año: el año actual con el mes y el día de nacimiento.
- **Línea 16:** Si hoy es antes del cumpleaños, resta 1. `ani--` significa «quita uno».
- **Línea 17:** Si tiene 0 años, devuelve «menos de 1 año» y termina.
- **Línea 18:** Si tiene 1, en singular. Si no, en plural.
- **Línea 19:** Termina la función.

### La próxima visita
Es un embudo: entran todas las citas y cada paso deja pasar solo algunas.

```vue
 21  function urmatoareaVizita() {
 22    const viitoare = props.programari
 23      .filter((p) => p.animal_id === props.animal.id)
 24      .filter((p) => p.status === "ceruta" || p.status === "confirmata")
 25      .filter((p) => p.data + p.ora_start > azi() + oraAcum())
 26      .sort((a, b) => (a.data + a.ora_start).localeCompare(b.data + b.ora_start))
 27    if (viitoare.length === 0) return "Nicio programare"
 28    return `${dataScurta(viitoare[0].data)}, ${viitoare[0].ora_start}`
 29  }
 30  </script>
```

- **Línea 21:** Empieza la función.
- **Línea 22:** Parte de todas las citas. El resultado final se guarda en `viitoare` (futuras).
- **Línea 23:** Deja solo las de este animal.
- **Línea 24:** Deja solo las pedidas o confirmadas. Fuera las anuladas y las terminadas.
- **Línea 25:** Deja solo las que aún no han pasado. Une fecha y hora en un texto, como `"2026-12-1611:00"`, y lo compara con el de ahora. Aquí comparar textos sí funciona, porque siempre tienen las mismas cifras, con ceros delante y del año a los minutos.
- **Línea 26:** Las ordena de la más cercana a la más lejana. `localeCompare` compara dos textos y dice cuál va antes.
- **Línea 27:** Si no queda ninguna, devuelve «Nicio programare» y termina.
- **Línea 28:** Si quedan, coge la primera (`[0]`) y escribe su fecha corta y su hora.
- **Líneas 29–30:** Terminan la función y el JavaScript.

### Lo que se ve

```vue
 32  <template>
 33    <li class="rounded-xl border border-line bg-white p-6">
 34      <div class="flex items-center gap-4">
 35        <span class="flex size-16 shrink-0 items-center justify-center rounded-full bg-accent-soft text-2xl text-accent">
 36          {{ animal.nume[0] }}
 37        </span>
 38        <div class="min-w-0">
 39          <h2 class="text-xl wrap-break-word">{{ animal.nume }}</h2>
 40          <p class="text-[15px] text-muted first-letter:uppercase">{{ animal.specie }} · {{ animal.rasa }}</p>
 41        </div>
 42      </div>
 43      <p v-if="animal.alergii" class="mt-4 w-fit rounded-full border border-field px-3 py-1 text-[13px] text-muted">
 44        Alergie: {{ animal.alergii }}
 45      </p>
```

- **Línea 32:** Empieza la parte visual.
- **Línea 33:** La tarjeta blanca. Es un `li` porque está dentro de la lista `ul` de `AnimaleleMele`.
- **Línea 34:** Una fila: círculo y nombre.
- **Línea 35:** El círculo verde de 64 px. `shrink-0` evita que se aplaste.
- **Líneas 36–37:** La primera letra del nombre, y el cierre.
- **Línea 38:** Agrupa el nombre y la especie.
- **Línea 39:** El nombre.
- **Línea 40:** Especie y raza, separadas por un punto. En los datos pone `câine`; `first-letter:uppercase` la muestra como «Câine».
- **Líneas 41–42:** Cierran el grupo y la fila.
- **Línea 43:** La etiqueta de alergia. Solo se ve si hay alergias: un texto vacío cuenta como «no».
- **Líneas 44–45:** El texto de la alergia y el cierre.

```vue
 47      <dl class="mt-5 grid grid-cols-2 gap-y-3 border-y border-line py-5 text-[15px]">
 48        <dt class="text-hint">Vârstă</dt>
 49        <dd>{{ varsta() }}</dd>
 50        <dt class="text-hint">Următoarea vizită</dt>
 51        <dd class="first-letter:uppercase">{{ urmatoareaVizita() }}</dd>
 52      </dl>
 53
 54      <button
 55        type="button"
 56        class="mt-3 cursor-pointer py-2 text-[15px] text-accent hover:underline"
 57        @click="emit('programeaza', animal.id)"
 58      >
 59        Programare nouă
 60      </button>
 61    </li>
 62  </template>
```

- **Línea 47:** Una lista de parejas en dos columnas, con una línea arriba y otra abajo.
- **Líneas 48–49:** «Vârstă» y su valor. Los paréntesis de `varsta()` ejecutan la función; se escribe lo que devuelve.
- **Líneas 50–51:** «Următoarea vizită» y su valor, calculado igual.
- **Línea 52:** Cierra la lista.
- **Líneas 54–55:** Empieza el botón, que no envía formularios.
- **Línea 56:** Parece un enlace: letra verde, subrayada al pasar el ratón.
- **Línea 57:** Al pulsarlo, avisa con el `id` de este animal.
- **Líneas 58–60:** Termina la apertura, el texto y el cierre.
- **Líneas 61–62:** Cierran la tarjeta y la parte visual.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
