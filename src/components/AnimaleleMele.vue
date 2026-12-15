<script setup>
import { ref } from "vue"
import AnimalCard from "./AnimalCard.vue"
import AnimalForm from "./AnimalForm.vue"

defineProps({
  animale: { type: Array, required: true },
  programari: { type: Array, required: true },
})
const emit = defineEmits(["programeaza", "adauga"])

const formularDeschis = ref(false)

function salveaza(animalNou) {
  emit("adauga", animalNou)
  formularDeschis.value = false
}
</script>

<template>
  <div class="flex flex-wrap items-center justify-between gap-4">
    <div>
      <h1 class="text-2xl md:text-[28px]">Animalele mele</h1>
      <p class="mt-1 text-hint">
        {{ animale.length === 1 ? "1 animal înregistrat" : `${animale.length} animale înregistrate` }} în contul tău.
      </p>
    </div>
    <button
      v-if="!formularDeschis"
      type="button"
      class="h-12 w-full cursor-pointer rounded-lg bg-accent px-6 text-white md:w-auto"
      @click="formularDeschis = true"
    >
      Adaugă animal
    </button>
  </div>

  <AnimalForm v-if="formularDeschis" @salveaza="salveaza" @anuleaza="formularDeschis = false" />

  <p v-if="animale.length === 0" class="mt-6 rounded-xl border border-line bg-white p-6 text-hint">
    Nu ai încă niciun animal înregistrat.
  </p>
  <ul v-else class="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
    <AnimalCard
      v-for="animal of animale"
      :key="animal.id"
      :animal="animal"
      :programari="programari"
      @programeaza="emit('programeaza', animal.id)"
    />
  </ul>
</template>
