# 11 · `src/components/AnimaleleMele.vue`

## La lógica
Es la pantalla del propietario. Tiene tres partes: el título con el botón «Adaugă animal», el formulario (escondido hasta que lo pides) y las tarjetas.

Esta pantalla **no guarda** los animales: los recibe de `App`. Lo único suyo es saber si el formulario está abierto, porque a nadie más le importa.

## Con qué se conecta
- **La usa** `App.vue`, que le da los animales y las citas.
- **Usa** `AnimalCard` (una por animal) y `AnimalForm`.
- **Avisa** a `App`: `programeaza` (quiero cita para este animal) y `adauga` (animal nuevo).

Hace de intermediaria: los avisos de la tarjeta y del formulario le llegan a ella, y ella los pasa a `App`. Un aviso solo sube un piso.

## Línea por línea

```vue
  1  <script setup>
  2  import { ref } from "vue"
  3  import AnimalCard from "./AnimalCard.vue"
  4  import AnimalForm from "./AnimalForm.vue"
  5
  6  defineProps({
  7    animale: { type: Array, required: true },
  8    programari: { type: Array, required: true },
  9  })
 10  const emit = defineEmits(["programeaza", "adauga"])
 11
 12  const formularDeschis = ref(false)
 13
 14  function salveaza(animalNou) {
 15    emit("adauga", animalNou)
 16    formularDeschis.value = false
 17  }
 18  </script>
```

- **Línea 1:** Empieza el JavaScript.
- **Línea 2:** Trae `ref`.
- **Líneas 3–4:** Traen la tarjeta y el formulario.
- **Línea 6:** Declara lo que recibe del padre.
- **Línea 7:** Los animales: una lista obligatoria.
- **Línea 8:** Las citas: otra lista obligatoria. Esta pantalla no las usa; las pasa a cada tarjeta.
- **Línea 9:** Cierra la declaración.
- **Línea 10:** Declara los dos avisos que puede dar.
- **Línea 12:** ¿Está abierto el formulario? Al principio, no.
- **Línea 14:** Se ejecuta cuando el formulario entrega un animal.
- **Línea 15:** Se lo pasa a `App`, que es quien lo guarda.
- **Línea 16:** Cierra el formulario.
- **Líneas 17–18:** Terminan la función y el JavaScript.

```vue
 20  <template>
 21    <div class="flex flex-wrap items-center justify-between gap-4">
 22      <div>
 23        <h1 class="text-2xl md:text-[28px]">Animalele mele</h1>
 24        <p class="mt-1 text-hint">
 25          {{ animale.length === 1 ? "1 animal înregistrat" : `${animale.length} animale înregistrate` }} în contul tău.
 26        </p>
 27      </div>
 28      <button
 29        v-if="!formularDeschis"
 30        type="button"
 31        class="h-12 w-full cursor-pointer rounded-lg bg-accent px-6 text-white md:w-auto"
 32        @click="formularDeschis = true"
 33      >
 34        Adaugă animal
 35      </button>
 36    </div>
```

- **Línea 20:** Empieza la parte visual.
- **Línea 21:** Una fila con el título a la izquierda y el botón a la derecha. Si no caben, uno debajo del otro.
- **Línea 22:** Agrupa el título y el subtítulo.
- **Línea 23:** El título.
- **Línea 24:** El subtítulo.
- **Línea 25:** Escribe cuántos hay. Si es exactamente 1, en singular; si no, en plural con el número.
- **Líneas 26–27:** Cierran el subtítulo y el grupo.
- **Línea 28:** Empieza el botón.
- **Línea 29:** Solo se ve si el formulario está cerrado.
- **Línea 30:** No envía ningún formulario.
- **Línea 31:** Aspecto: verde; todo el ancho en el móvil y el justo en pantallas grandes.
- **Línea 32:** Al pulsarlo, abre el formulario.
- **Líneas 33–35:** Termina la apertura, el texto y el cierre.
- **Línea 36:** Cierra la fila.

```vue
 38    <AnimalForm v-if="formularDeschis" @salveaza="salveaza" @anuleaza="formularDeschis = false" />
 39
 40    <p v-if="animale.length === 0" class="mt-6 rounded-xl border border-line bg-white p-6 text-hint">
 41      Nu ai încă niciun animal înregistrat.
 42    </p>
 43    <ul v-else class="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
 44      <AnimalCard
 45        v-for="animal of animale"
 46        :key="animal.id"
 47        :animal="animal"
 48        :programari="programari"
 49        @programeaza="emit('programeaza', animal.id)"
 50      />
 51    </ul>
 52  </template>
```

- **Línea 38:** El formulario, solo si está abierto. Si avisa `salveaza`, ejecuta la función `salveaza`. Si avisa `anuleaza`, se cierra sin guardar.
- **Línea 40:** Si la lista está vacía (tiene 0 elementos), muestra un mensaje.
- **Líneas 41–42:** El texto del mensaje y el cierre.
- **Línea 43:** Si no está vacía, la cuadrícula: 1 columna en el móvil, 2 desde 768 px y 3 desde 1280 px.
- **Línea 44:** Empieza la tarjeta.
- **Línea 45:** La repite una vez por cada animal de la lista.
- **Línea 46:** Su identificador es el `id` del animal, que nunca se repite.
- **Línea 47:** Le da a la tarjeta su animal.
- **Línea 48:** Le da las citas.
- **Línea 49:** Si la tarjeta avisa `programeaza`, esta pantalla avisa a `App` con el `id` del animal.
- **Líneas 50–52:** Cierran la tarjeta, la lista y la parte visual.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
