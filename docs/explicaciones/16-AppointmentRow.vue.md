# 16 · `src/components/AppointmentRow.vue`

## La lógica
Es **una** fila de la tabla: una cita. Muestra sus datos y, según el estado, un botón:

| Estado | Botón | Quién lo ve |
|---|---|---|
| `confirmata` | Check-in | Médico y recepción |
| `sosit` | Începe consultația | Solo el médico |
| Los demás | Ninguno | — |

Al pulsar Check-in, la fila **no** cambia el estado. Avisa, y el cambio lo hace `App`. Después le llega la cita con el estado nuevo, y el botón desaparece solo.

## Con qué se conecta
- **La usa** `ProgramulZilei.vue`, que le da la cita y si es médico.
- **Usa** `StatusBadge.vue` para la etiqueta de color.
- **Avisa** `checkin` e `incepe`.

El camino del clic: `AppointmentRow` → `ProgramulZilei` → `App`, que ejecuta `faCheckin`.

## Línea por línea

```vue
  1  <script setup>
  2  import StatusBadge from "./StatusBadge.vue"
  3
  4  defineProps({
  5    programare: { type: Object, required: true },
  6    esteMedic: { type: Boolean, default: false },
  7  })
  8  const emit = defineEmits(["checkin", "incepe"])
  9  </script>
```

- **Línea 1:** Empieza el JavaScript.
- **Línea 2:** Trae la etiqueta de estado.
- **Línea 4:** Declara lo que recibe.
- **Línea 5:** La cita: una ficha obligatoria.
- **Línea 6:** Si quien mira es médico. Por defecto, no.
- **Línea 7:** Cierra la declaración.
- **Línea 8:** Declara los dos avisos.
- **Línea 9:** Termina el JavaScript.

```vue
 11  <template>
 12    <tr class="border-t border-line">
 13      <td class="px-4 py-4 md:px-6">{{ programare.ora_start }}</td>
 14      <td class="py-4 pr-2">
 15        {{ programare.animal.nume }} · {{ programare.animal.specie }}
 16        <!-- On a phone the Motiv column is hidden, so it goes here -->
 17        <p class="text-[13px] text-hint md:hidden">{{ programare.motiv }}</p>
 18      </td>
 19      <td class="hidden py-4 pr-2 md:table-cell">{{ programare.proprietar.prenume }} {{ programare.proprietar.nume }}</td>
 20      <td class="hidden py-4 pr-2 md:table-cell">{{ programare.motiv }}</td>
```

- **Línea 11:** Empieza la parte visual.
- **Línea 12:** La fila, con una línea arriba.
- **Línea 13:** Celda de la hora.
- **Línea 14:** Celda del paciente.
- **Línea 15:** El nombre y la especie. `programare.animal.nume` se lee: «de la cita, el animal; del animal, el nombre».
- **Línea 16:** Comentario: en el móvil la columna del motivo está escondida, así que va aquí.
- **Línea 17:** El motivo, en pequeño. `md:hidden`: solo se ve en el móvil.
- **Línea 18:** Cierra la celda.
- **Línea 19:** El dueño. `hidden … md:table-cell`: solo en pantallas grandes.
- **Línea 20:** El motivo en su propia columna, solo en pantallas grandes.

```vue
 21      <td class="py-4 pr-4">
 22        <div class="flex flex-col items-start gap-2 md:flex-row md:items-center md:justify-between">
 23          <StatusBadge :status="programare.status" />
 24          <button
 25            v-if="programare.status === 'confirmata'"
 26            type="button"
 27            class="h-9 cursor-pointer rounded-lg border border-accent bg-white px-4 text-sm text-accent hover:bg-page"
 28            @click="emit('checkin', programare.id)"
 29          >
 30            Check-in
 31          </button>
 32          <button
 33            v-if="esteMedic && programare.status === 'sosit'"
 34            type="button"
 35            class="cursor-pointer rounded-lg border border-accent bg-white px-4 py-2 text-sm text-accent hover:bg-page"
 36            @click="emit('incepe', programare.id)"
 37          >
 38            Începe consultația
 39          </button>
 40        </div>
 41      </td>
 42    </tr>
 43  </template>
```

- **Línea 21:** Celda del estado.
- **Línea 22:** En el móvil, etiqueta y botón uno debajo del otro; en grande, uno al lado del otro.
- **Línea 23:** La etiqueta de color. Le da el estado de la cita.
- **Línea 24:** Empieza el botón «Check-in».
- **Línea 25:** Solo existe si la cita está confirmada.
- **Línea 26:** No envía formularios.
- **Línea 27:** Aspecto: blanco con borde verde.
- **Línea 28:** Al pulsarlo, avisa `checkin` con el número de la cita.
- **Líneas 29–31:** Termina la apertura, el texto y el cierre.
- **Línea 32:** Empieza el botón «Începe consultația».
- **Línea 33:** Solo existe si se cumplen las dos cosas: quien mira es médico **y** el animal ha llegado.
- **Líneas 34–35:** Tipo y aspecto.
- **Línea 36:** Avisa `incepe` con el número de la cita.
- **Líneas 37–39:** Termina la apertura, el texto y el cierre.
- **Líneas 40–43:** Cierran la caja, la celda, la fila y la parte visual.

---
[← Índice](README.md) · [Conceptos básicos](00-conceptos-basicos.md)
