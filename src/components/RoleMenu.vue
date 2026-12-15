<script setup>
import ButonMeniu from "./ButonMeniu.vue"

defineProps({ rol: { type: String, required: true } })
const emit = defineEmits(["deconecteaza"])

// Two-way: a click changes the screen that App.vue keeps
const ecran = defineModel("ecran", { type: String, required: true })
</script>

<template>
  <!-- Phone: bar at the bottom. From md up: menu on the left. -->
  <nav
    aria-label="Meniu"
    class="fixed inset-x-0 bottom-0 flex border-t border-line bg-white md:static md:w-60 md:shrink-0 md:flex-col md:gap-1 md:border-t-0 md:border-r md:p-3"
  >
    <p class="hidden px-3 py-2 text-xs text-hint md:block">MENIU</p>
    <ButonMeniu v-if="rol === 'proprietar'" :activ="ecran === 'animale'" @click="ecran = 'animale'">
      Animalele mele
    </ButonMeniu>
    <ButonMeniu
      v-if="rol === 'medic' || rol === 'receptioner'"
      :activ="ecran === 'program'"
      @click="ecran = 'program'"
    >
      Programul zilei
    </ButonMeniu>
    <ButonMeniu
      v-if="rol === 'proprietar' || rol === 'receptioner'"
      :activ="ecran === 'programare'"
      @click="ecran = 'programare'"
    >
      Programare nouă
    </ButonMeniu>
    <!-- md:mt-auto pushes it to the bottom of the menu -->
    <ButonMeniu class="md:mt-auto" @click="emit('deconecteaza')">Deconectare</ButonMeniu>
  </nav>
</template>
