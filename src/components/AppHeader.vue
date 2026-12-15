<script setup>
import logo from "../assets/logo.png"

defineProps({ utilizator: { type: Object, required: true } })

const numeRol = {
  proprietar: "Proprietar",
  medic: "Medic veterinar",
  asistent: "Asistent",
  receptioner: "Recepție",
  admin: "Admin",
}
</script>

<template>
  <header class="flex items-center gap-3 border-b border-line bg-white px-4 py-3 md:px-6">
    <img :src="logo" alt="" class="size-8 md:size-10" />
    <p class="mr-auto text-xl text-accent md:text-2xl">Clinica Veterinară</p>

    <span class="flex size-10 items-center justify-center rounded-full bg-accent-soft text-accent">
      {{ utilizator.prenume[0] }}{{ utilizator.nume[0] }}
    </span>
    <div class="hidden md:block">
      <p>{{ utilizator.prenume }} {{ utilizator.nume }}</p>
      <p class="text-sm text-hint">{{ numeRol[utilizator.rol] }}</p>
    </div>
  </header>
</template>
