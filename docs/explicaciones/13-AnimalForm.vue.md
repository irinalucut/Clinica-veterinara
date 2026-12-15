# 13 · `src/components/AnimalForm.vue`

## La lógica
Es el formulario para añadir un animal. Recoge lo que escribes y, al guardar, lo empaqueta en una ficha y la entrega. Él no la guarda en ninguna lista.

No hace falta vaciarlo después: al guardar, `AnimaleleMele` lo quita de la página. La próxima vez se crea uno nuevo, vacío.

## Con qué se conecta
- **Lo usa** `AnimaleleMele.vue`, que lo abre y lo cierra.
- **Usa** `azi` de `timp.js`.
- **Avisa** `salveaza` (con el animal) o `anuleaza`.

El camino completo: `AnimalForm` → `AnimaleleMele` → `App`, que añade el `id` y el dueño.

## Línea por línea

```vue
  1  <script setup>
  2  import { ref } from "vue"
  3  import { azi } from "../utils/timp.js"
  4
  5  const emit = defineEmits(["salveaza", "anuleaza"])
  6
  7  const nume = ref("")
  8  const specie = ref("")
  9  const rasa = ref("")
 10  const sex = ref("")
 11  const dataNasterii = ref("")
 12  const alergii = ref("")
 13  const sterilizat = ref(false)
```

- **Línea 1:** Empieza el JavaScript.
- **Línea 2:** Trae `ref`.
- **Línea 3:** Trae la función que da la fecha de hoy.
- **Línea 5:** Declara los dos avisos posibles.
- **Líneas 7–12:** Una variable vigilada por campo: nombre, especie, raza, sexo, nacimiento y alergias. Empiezan vacías.
- **Línea 13:** ¿Está esterilizado? Es un sí o no, por eso empieza en `false` y no en `""`.

```vue
 15  function trimite() {
 16    emit("salveaza", {
 17      nume: nume.value,
 18      specie: specie.value,
 19      rasa: rasa.value,
 20      data_nasterii: dataNasterii.value,
 21      sex: sex.value,
 22      sterilizat: sterilizat.value,
 23      alergii: alergii.value,
 24    })
 25  }
 26  </script>
```

- **Línea 15:** Se ejecuta al guardar.
- **Línea 16:** Avisa `salveaza` y entrega una ficha. `{` la abre.
- **Líneas 17–19:** Nombre, especie y raza. A la izquierda, el nombre del dato en la ficha; a la derecha, el valor escrito.
- **Línea 20:** El nacimiento. La ficha usa `data_nasterii`, igual que `animale.js`. Si el nombre fuera distinto, la tarjeta no lo encontraría.
- **Líneas 21–23:** Sexo, esterilizado y alergias.
- **Línea 24:** Cierra la ficha y el aviso.
- **Líneas 25–26:** Terminan la función y el JavaScript.

### Los campos

```vue
 28  <template>
 29    <form class="mt-6 rounded-xl border border-line bg-white p-4 md:p-6" @submit.prevent="trimite">
 30      <h2 class="text-xl">Date despre animal</h2>
 31      <div class="mt-5 grid gap-6 md:grid-cols-3">
 32        <label>
 33          Nume
 34          <input v-model.trim="nume" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3" />
 35        </label>
 36        <label>
 37          Specie
 38          <select v-model="specie" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3">
 39            <option value="" disabled>Alege specia</option>
 40            <option value="câine">Câine</option>
 41            <option value="pisică">Pisică</option>
 42            <option value="papagal">Papagal</option>
 43            <option value="iepure">Iepure</option>
 44          </select>
 45        </label>
 46        <label>
 47          Rasă
 48          <input v-model.trim="rasa" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3" />
 49        </label>
```

- **Línea 28:** Empieza la parte visual.
- **Línea 29:** El formulario, con aspecto de tarjeta. Al enviarlo, ejecuta `trimite` sin recargar la página.
- **Línea 30:** El título.
- **Línea 31:** Cuadrícula de campos: uno debajo de otro en el móvil, tres columnas en pantallas grandes.
- **Líneas 32–33:** Empieza el grupo «Nume».
- **Línea 34:** El campo, unido a `nume`. Es obligatorio (`required`).
- **Línea 35:** Cierra el grupo.
- **Líneas 36–37:** Empieza el grupo «Specie».
- **Línea 38:** Un desplegable unido a `specie`, obligatorio.
- **Línea 39:** La opción inicial. Como su valor es `""`, cuenta como vacía, y `required` no deja guardar.
- **Líneas 40–43:** Las especies. `value` va en minúscula, como en `animale.js`.
- **Líneas 44–45:** Cierran el desplegable y el grupo.
- **Líneas 46–49:** El grupo «Rasă», igual que el del nombre.

```vue
 50        <label>
 51          Sex
 52          <select v-model="sex" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3">
 53            <option value="" disabled>Alege sexul</option>
 54            <option value="F">Femelă</option>
 55            <option value="M">Mascul</option>
 56          </select>
 57        </label>
 58        <label>
 59          Data nașterii
 60          <input
 61            v-model="dataNasterii"
 62            type="date"
 63            required
 64            :max="azi()"
 65            class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3"
 66          />
 67        </label>
 68        <label>
 69          Alergii (opțional)
 70          <input v-model.trim="alergii" class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3" />
 71        </label>
 72      </div>
```

- **Líneas 50–51:** Empieza el grupo «Sex».
- **Línea 52:** El desplegable, unido a `sex`.
- **Línea 53:** La opción inicial, que no se puede elegir.
- **Líneas 54–55:** Se guarda `F` o `M`; se lee «Femelă» o «Mascul».
- **Líneas 56–57:** Cierran el desplegable y el grupo.
- **Líneas 58–59:** Empieza el grupo «Data nașterii».
- **Líneas 60–61:** El campo, unido a `dataNasterii`.
- **Línea 62:** `type="date"`: el navegador muestra un calendario.
- **Línea 63:** Es obligatorio.
- **Línea 64:** La fecha máxima es hoy: no puede nacer en el futuro. Lleva dos puntos porque `azi()` es código.
- **Líneas 65–67:** El aspecto y los cierres.
- **Líneas 68–69:** Empieza el grupo «Alergii».
- **Línea 70:** Este campo no lleva `required`: es opcional.
- **Líneas 71–72:** Cierran el grupo y la cuadrícula.

### La casilla y los botones

```vue
 74      <label class="mt-5 flex items-center gap-2 text-[15px] text-muted">
 75        <input v-model="sterilizat" type="checkbox" class="size-4 accent-accent" />
 76        Animalul este sterilizat
 77      </label>
 78
 79      <div class="mt-6 flex flex-wrap justify-end gap-3">
 80        <button
 81          type="button"
 82          class="h-12 cursor-pointer rounded-lg border border-accent bg-white px-6 text-accent"
 83          @click="emit('anuleaza')"
 84        >
 85          Anulează
 86        </button>
 87        <button type="submit" class="h-12 cursor-pointer rounded-lg bg-accent px-6 text-white">Salvează animalul</button>
 88      </div>
 89    </form>
 90  </template>
```

- **Línea 74:** El grupo de la casilla, con el texto al lado.
- **Línea 75:** `type="checkbox"` es una casilla. Con ella, `v-model` guarda `true` o `false`.
- **Líneas 76–77:** El texto y el cierre.
- **Línea 79:** La fila de botones, a la derecha.
- **Líneas 80–81:** El botón de cancelar. `type="button"` es importante: sin él, enviaría el formulario.
- **Línea 82:** Aspecto secundario: blanco con borde verde.
- **Línea 83:** Avisa `anuleaza`.
- **Líneas 84–86:** Termina la apertura, el texto y el cierre.
- **Línea 87:** El botón de guardar. Al ser `submit`, el navegador revisa los campos obligatorios y después se ejecuta `trimite`.
- **Líneas 88–90:** Cierran la fila, el formulario y la parte visual.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
