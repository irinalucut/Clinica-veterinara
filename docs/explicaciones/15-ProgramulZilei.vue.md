# 15 · `src/components/ProgramulZilei.vue`

## La lógica
Muestra las citas de un día. La usan el médico y recepción. Tiene tres partes: los botones Ieri/Azi/Mâine, cuatro cifras y la tabla.

Todo depende de un solo dato: `zi`, el día elegido. Al cambiarlo, la lista, las cifras y la tabla se recalculan solas.

Esta pantalla no sabe quién ha entrado. `App` ya le da las citas filtradas: al médico, las suyas; a recepción, todas.

## Con qué se conecta
- **La usa** `App.vue`, que le da animales, citas y si es médico.
- **Lee** `utilizatori.js`, para el nombre de los dueños.
- **Usa** tres funciones de `timp.js`.
- **Usa** `AppointmentRow` para cada fila.
- **Avisa** `checkin` e `incepe`, que le llegan de las filas y pasa a `App`.

## Línea por línea

### Lo que trae y lo que recibe

```vue
  1  <script setup>
  2  import { ref, computed } from "vue"
  3  import { utilizatori } from "../data/utilizatori.js"
  4  import { azi, adunaZile, dataLunga } from "../utils/timp.js"
  5  import AppointmentRow from "./AppointmentRow.vue"
  6
  7  const props = defineProps({
  8    animale: { type: Array, required: true },
  9    programari: { type: Array, required: true },
 10    esteMedic: { type: Boolean, default: false },
 11  })
 12  const emit = defineEmits(["checkin", "incepe"])
 13
 14  const zi = ref(azi()) // the day on the page
 15  const zile = [
 16    { text: "‹ Ieri", data: adunaZile(azi(), -1) },
 17    { text: "Azi", data: azi() },
 18    { text: "Mâine ›", data: adunaZile(azi(), 1) },
 19  ]
```

- **Línea 1:** Empieza el JavaScript.
- **Línea 2:** Trae `ref` y `computed`.
- **Línea 3:** Trae los usuarios.
- **Línea 4:** Trae las herramientas de fechas.
- **Línea 5:** Trae la fila.
- **Línea 7:** Declara lo que recibe.
- **Líneas 8–9:** Los animales y las citas: listas obligatorias.
- **Línea 10:** Si es médico. Por defecto, no.
- **Línea 11:** Cierra la declaración.
- **Línea 12:** Declara los dos avisos.
- **Línea 14:** El día que se ve. Empieza en hoy.
- **Línea 15:** Una lista con los tres botones. Cada uno tiene un texto y una fecha.
- **Línea 16:** Ayer: hoy más −1.
- **Línea 17:** Hoy.
- **Línea 18:** Mañana: hoy más 1.
- **Línea 19:** Cierra la lista.

### Las citas del día

```vue
 21  // The appointments of the day, in order, each with its animal and owner
 22  const programariZi = computed(() =>
 23    props.programari
 24      .filter((p) => p.data === zi.value)
 25      .sort((a, b) => a.ora_start.localeCompare(b.ora_start))
 26      .map((p) => {
 27        const animal = props.animale.find((a) => a.id === p.animal_id)
 28        const proprietar = utilizatori.find((u) => u.id === animal.proprietar_id)
 29        return { ...p, animal, proprietar }
 30      })
 31  )
```

- **Línea 21:** Comentario: las citas del día, en orden, cada una con su animal y su dueño.
- **Línea 22:** Empieza el cálculo.
- **Línea 23:** Parte de las citas recibidas.
- **Línea 24:** Paso 1: solo las del día elegido.
- **Línea 25:** Paso 2: las ordena por hora.
- **Línea 26:** Paso 3: `map` transforma cada cita. Las llaves y el `return` de la línea 29 hacen falta porque son varias instrucciones.
- **Línea 27:** Busca el animal de la cita.
- **Línea 28:** Busca al dueño de ese animal.
- **Línea 29:** Devuelve una ficha nueva: una copia de la cita (`...p`) más el animal y el dueño. Escribir solo `animal` es una forma corta de `animal: animal`.
- **Líneas 30–31:** Cierran la transformación y el cálculo.

### Las cifras

```vue
 33  function numara(...statusuriCautate) {
 34    return programariZi.value.filter((p) => statusuriCautate.includes(p.status)).length
 35  }
 36
 37  const cifre = computed(() => [
 38    { text: "Programări", numar: programariZi.value.length },
 39    { text: "Finalizate", numar: numara("finalizata") },
 40    { text: "În așteptare", numar: numara("sosit") },
 41    { text: "Urmează", numar: numara("ceruta", "confirmata") },
 42  ])
 43  </script>
```

- **Línea 33:** Función para contar citas. Los tres puntos permiten darle uno o varios estados; los recibe todos en una lista.
- **Línea 34:** Se queda con las citas cuyo estado está en esa lista (`includes` es «¿contiene…?») y devuelve cuántas son.
- **Línea 35:** Termina la función.
- **Línea 37:** Empieza la lista de las cuatro cifras.
- **Línea 38:** El total de citas.
- **Línea 39:** Las terminadas.
- **Línea 40:** En espera: las que han hecho el check-in.
- **Línea 41:** Las que faltan por venir: pedidas o confirmadas.
- **Líneas 42–43:** Cierran la lista y el JavaScript.

### Título y botones de día

```vue
 45  <template>
 46    <div class="flex flex-wrap items-end justify-between gap-4">
 47      <div>
 48        <h1 class="text-2xl md:text-[28px]">Programul zilei</h1>
 49        <p class="mt-1 text-hint first-letter:uppercase">{{ dataLunga(zi) }}</p>
 50      </div>
 51      <div class="flex gap-2">
 52        <button
 53          v-for="z of zile"
 54          :key="z.data"
 55          type="button"
 56          :aria-pressed="z.data === zi"
 57          class="h-9 cursor-pointer rounded-lg border px-4 text-[15px]"
 58          :class="z.data === zi ? 'border-accent-soft bg-accent-soft text-accent' : 'border-field bg-white text-muted'"
 59          @click="zi = z.data"
 60        >
 61          {{ z.text }}
 62        </button>
 63      </div>
 64    </div>
```

- **Línea 45:** Empieza la parte visual.
- **Línea 46:** Una fila: título a la izquierda y botones a la derecha.
- **Líneas 47–50:** El título y debajo la fecha, escrita en largo.
- **Línea 51:** La fila de botones.
- **Línea 52:** Empieza el botón.
- **Líneas 53–54:** Se repite por cada día de `zile`. Su identificador es la fecha.
- **Línea 55:** No envía formularios.
- **Línea 56:** Para lectores de pantalla: si es el día elegido.
- **Línea 57:** Aspecto fijo.
- **Línea 58:** Verde suave si es el elegido; blanco si no.
- **Línea 59:** Al pulsarlo, cambia el día. Todo lo demás se actualiza solo.
- **Líneas 60–62:** Termina la apertura, escribe el texto y cierra.
- **Líneas 63–64:** Cierran la fila de botones y la fila del título.

### Las cuatro cifras

```vue
 66    <ul class="mt-6 grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
 67      <li v-for="c of cifre" :key="c.text" class="rounded-xl border border-line bg-white p-4 md:px-6">
 68        <p class="text-sm text-muted">{{ c.text }}</p>
 69        <p class="mt-1 text-[28px]">{{ c.numar }}</p>
 70      </li>
 71    </ul>
```

- **Línea 66:** Una cuadrícula: 2 columnas en el móvil y 4 en pantallas grandes.
- **Línea 67:** Una tarjeta por cada cifra.
- **Línea 68:** El texto, por ejemplo «Finalizate».
- **Línea 69:** El número, en grande.
- **Líneas 70–71:** Cierran la tarjeta y la cuadrícula.

### La tabla

```vue
 73    <div class="mt-6 overflow-hidden rounded-xl border border-line bg-white">
 74      <p v-if="programariZi.length === 0" class="p-6 text-hint">Nicio programare în această zi.</p>
 75      <table v-else class="w-full text-left text-[15px]">
 76        <thead class="bg-page text-sm text-muted">
 77          <tr>
 78            <th class="px-4 py-3 font-normal md:px-6">Ora</th>
 79            <th class="py-3 font-normal">Pacient</th>
 80            <th class="hidden py-3 font-normal md:table-cell">Proprietar</th>
 81            <th class="hidden py-3 font-normal md:table-cell">Motiv</th>
 82            <th class="py-3 pr-4 font-normal">Status</th>
 83          </tr>
 84        </thead>
 85        <tbody>
 86          <AppointmentRow
 87            v-for="p of programariZi"
 88            :key="p.id"
 89            :programare="p"
 90            :este-medic="esteMedic"
 91            @checkin="emit('checkin', p.id)"
 92            @incepe="emit('incepe', p.id)"
 93          />
 94        </tbody>
 95      </table>
 96    </div>
 97  </template>
```

- **Línea 73:** La caja blanca. `overflow-hidden` recorta las esquinas de la tabla para que sean redondas.
- **Línea 74:** Si no hay citas ese día, un mensaje.
- **Línea 75:** Si hay, la tabla.
- **Líneas 76–77:** La cabecera y su fila.
- **Líneas 78–79:** Los títulos «Ora» y «Pacient».
- **Líneas 80–81:** «Proprietar» y «Motiv». En el móvil se esconden porque no caben.
- **Línea 82:** El título «Status».
- **Líneas 83–84:** Cierran la fila y la cabecera.
- **Línea 85:** Empieza el cuerpo.
- **Línea 86:** Empieza la fila de una cita.
- **Líneas 87–88:** Se repite por cada cita del día, identificada por su `id`.
- **Línea 89:** Le da la cita, ya con su animal y su dueño.
- **Línea 90:** Le dice si quien mira es médico.
- **Líneas 91–92:** Si la fila avisa, pasa el aviso a `App` con el número de la cita.
- **Línea 93:** Cierra la fila.
- **Líneas 94–97:** Cierran el cuerpo, la tabla, la caja y la parte visual.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
