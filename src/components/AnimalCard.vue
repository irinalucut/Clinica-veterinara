<script setup>
import { azi, oraAcum, inData, dataScurta } from "../utils/timp.js"

const props = defineProps({
  animal: { type: Object, required: true },
  programari: { type: Array, required: true },
})
const emit = defineEmits(["programeaza"])

function varsta() {
  const nascut = inData(props.animal.data_nasterii)
  const acum = new Date()
  let ani = acum.getFullYear() - nascut.getFullYear()
  // The birthday has not come yet this year: one year less
  const ziDeNastere = new Date(acum.getFullYear(), nascut.getMonth(), nascut.getDate())
  if (acum < ziDeNastere) ani--
  if (ani === 0) return "sub 1 an"
  return ani === 1 ? "1 an" : `${ani} ani`
}

function urmatoareaVizita() {
  const viitoare = props.programari
    .filter((p) => p.animal_id === props.animal.id)
    .filter((p) => p.status === "ceruta" || p.status === "confirmata")
    .filter((p) => p.data + p.ora_start > azi() + oraAcum())
    .sort((a, b) => (a.data + a.ora_start).localeCompare(b.data + b.ora_start))
  if (viitoare.length === 0) return "Nicio programare"
  return `${dataScurta(viitoare[0].data)}, ${viitoare[0].ora_start}`
}
</script>

<template>
  <li class="rounded-xl border border-line bg-white p-6">
    <div class="flex items-center gap-4">
      <span class="flex size-16 shrink-0 items-center justify-center rounded-full bg-accent-soft text-2xl text-accent">
        {{ animal.nume[0] }}
      </span>
      <div class="min-w-0">
        <h2 class="text-xl wrap-break-word">{{ animal.nume }}</h2>
        <p class="text-[15px] text-muted first-letter:uppercase">{{ animal.specie }} · {{ animal.rasa }}</p>
      </div>
    </div>
    <p v-if="animal.alergii" class="mt-4 w-fit rounded-full border border-field px-3 py-1 text-[13px] text-muted">
      Alergie: {{ animal.alergii }}
    </p>

    <dl class="mt-5 grid grid-cols-2 gap-y-3 border-y border-line py-5 text-[15px]">
      <dt class="text-hint">Vârstă</dt>
      <dd>{{ varsta() }}</dd>
      <dt class="text-hint">Următoarea vizită</dt>
      <dd class="first-letter:uppercase">{{ urmatoareaVizita() }}</dd>
    </dl>

    <button
      type="button"
      class="mt-3 cursor-pointer py-2 text-[15px] text-accent hover:underline"
      @click="emit('programeaza', animal.id)"
    >
      Programare nouă
    </button>
  </li>
</template>
