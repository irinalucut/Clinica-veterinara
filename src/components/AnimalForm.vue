<script setup>
import { ref } from "vue"
import { azi } from "../utils/timp.js"

const emit = defineEmits(["salveaza", "anuleaza"])

const nume = ref("")
const specie = ref("")
const rasa = ref("")
const sex = ref("")
const dataNasterii = ref("")
const alergii = ref("")
const sterilizat = ref(false)

function trimite() {
  emit("salveaza", {
    nume: nume.value,
    specie: specie.value,
    rasa: rasa.value,
    data_nasterii: dataNasterii.value,
    sex: sex.value,
    sterilizat: sterilizat.value,
    alergii: alergii.value,
  })
}
</script>

<template>
  <form class="mt-6 rounded-xl border border-line bg-white p-4 md:p-6" @submit.prevent="trimite">
    <h2 class="text-xl">Date despre animal</h2>
    <div class="mt-5 grid gap-6 md:grid-cols-3">
      <label>
        Nume
        <input v-model.trim="nume" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3" />
      </label>
      <label>
        Specie
        <select v-model="specie" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3">
          <option value="" disabled>Alege specia</option>
          <option value="câine">Câine</option>
          <option value="pisică">Pisică</option>
          <option value="papagal">Papagal</option>
          <option value="iepure">Iepure</option>
        </select>
      </label>
      <label>
        Rasă
        <input v-model.trim="rasa" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3" />
      </label>
      <label>
        Sex
        <select v-model="sex" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3">
          <option value="" disabled>Alege sexul</option>
          <option value="F">Femelă</option>
          <option value="M">Mascul</option>
        </select>
      </label>
      <label>
        Data nașterii
        <input
          v-model="dataNasterii"
          type="date"
          required
          :max="azi()"
          class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3"
        />
      </label>
      <label>
        Alergii (opțional)
        <input v-model.trim="alergii" class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3" />
      </label>
    </div>

    <label class="mt-5 flex items-center gap-2 text-[15px] text-muted">
      <input v-model="sterilizat" type="checkbox" class="size-4 accent-accent" />
      Animalul este sterilizat
    </label>

    <div class="mt-6 flex flex-wrap justify-end gap-3">
      <button
        type="button"
        class="h-12 cursor-pointer rounded-lg border border-accent bg-white px-6 text-accent"
        @click="emit('anuleaza')"
      >
        Anulează
      </button>
      <button type="submit" class="h-12 cursor-pointer rounded-lg bg-accent px-6 text-white">Salvează animalul</button>
    </div>
  </form>
</template>
