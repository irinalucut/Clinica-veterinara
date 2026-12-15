<script setup>
import { ref, computed } from "vue"
import { utilizatori } from "../data/utilizatori.js"
import { azi, adunaZile, dataLunga } from "../utils/timp.js"
import AppointmentRow from "./AppointmentRow.vue"

const props = defineProps({
  animale: { type: Array, required: true },
  programari: { type: Array, required: true },
  esteMedic: { type: Boolean, default: false },
})
const emit = defineEmits(["checkin", "incepe"])

const zi = ref(azi()) // the day on the page
const zile = [
  { text: "‹ Ieri", data: adunaZile(azi(), -1) },
  { text: "Azi", data: azi() },
  { text: "Mâine ›", data: adunaZile(azi(), 1) },
]

// The appointments of the day, in order, each with its animal and owner
const programariZi = computed(() =>
  props.programari
    .filter((p) => p.data === zi.value)
    .sort((a, b) => a.ora_start.localeCompare(b.ora_start))
    .map((p) => {
      const animal = props.animale.find((a) => a.id === p.animal_id)
      const proprietar = utilizatori.find((u) => u.id === animal.proprietar_id)
      return { ...p, animal, proprietar }
    })
)

function numara(...statusuriCautate) {
  return programariZi.value.filter((p) => statusuriCautate.includes(p.status)).length
}

const cifre = computed(() => [
  { text: "Programări", numar: programariZi.value.length },
  { text: "Finalizate", numar: numara("finalizata") },
  { text: "În așteptare", numar: numara("sosit") },
  { text: "Urmează", numar: numara("ceruta", "confirmata") },
])
</script>

<template>
  <div class="flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 class="text-2xl md:text-[28px]">Programul zilei</h1>
      <p class="mt-1 text-hint first-letter:uppercase">{{ dataLunga(zi) }}</p>
    </div>
    <div class="flex gap-2">
      <button
        v-for="z of zile"
        :key="z.data"
        type="button"
        :aria-pressed="z.data === zi"
        class="h-9 cursor-pointer rounded-lg border px-4 text-[15px]"
        :class="z.data === zi ? 'border-accent-soft bg-accent-soft text-accent' : 'border-field bg-white text-muted'"
        @click="zi = z.data"
      >
        {{ z.text }}
      </button>
    </div>
  </div>

  <ul class="mt-6 grid grid-cols-2 gap-3 md:gap-6 lg:grid-cols-4">
    <li v-for="c of cifre" :key="c.text" class="rounded-xl border border-line bg-white p-4 md:px-6">
      <p class="text-sm text-muted">{{ c.text }}</p>
      <p class="mt-1 text-[28px]">{{ c.numar }}</p>
    </li>
  </ul>

  <div class="mt-6 overflow-hidden rounded-xl border border-line bg-white">
    <p v-if="programariZi.length === 0" class="p-6 text-hint">Nicio programare în această zi.</p>
    <table v-else class="w-full text-left text-[15px]">
      <thead class="bg-page text-sm text-muted">
        <tr>
          <th class="px-4 py-3 font-normal md:px-6">Ora</th>
          <th class="py-3 font-normal">Pacient</th>
          <th class="hidden py-3 font-normal md:table-cell">Proprietar</th>
          <th class="hidden py-3 font-normal md:table-cell">Motiv</th>
          <th class="py-3 pr-4 font-normal">Status</th>
        </tr>
      </thead>
      <tbody>
        <AppointmentRow
          v-for="p of programariZi"
          :key="p.id"
          :programare="p"
          :este-medic="esteMedic"
          @checkin="emit('checkin', p.id)"
          @incepe="emit('incepe', p.id)"
        />
      </tbody>
    </table>
  </div>
</template>
