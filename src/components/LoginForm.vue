<script setup>
import { ref } from "vue"
import { utilizatori } from "../data/utilizatori.js"
import logo from "../assets/logo.png"

const emit = defineEmits(["conecteaza"])

const email = ref("")
const parola = ref("")
const eroare = ref("")
const rol = ref("") // role of the test account

// Writes the email of the first user with the chosen role
function alegeContDeTest() {
  email.value = utilizatori.find((u) => u.rol === rol.value).email
  eroare.value = ""
}

// There is no server yet, so the password is asked for but not checked
function trimite() {
  const cont = utilizatori.find((u) => u.email === email.value.toLowerCase() && u.activ)
  if (!cont) {
    eroare.value = "Nu există un cont activ cu acest email."
    return
  }
  emit("conecteaza", cont)
}
</script>

<template>
  <main class="flex min-h-screen flex-col items-center justify-center gap-6 bg-page p-4 text-ink">
    <form
      class="w-full max-w-[460px] rounded-xl border border-line bg-white p-6 md:p-10"
      @submit.prevent="trimite"
    >
      <img :src="logo" alt="" class="mx-auto size-20" />
      <p class="mt-3 text-center text-2xl text-accent">Clinica Veterinară</p>
      <h1 class="mt-6 text-center text-[28px]">Autentificare</h1>
      <p class="mt-1 text-center text-hint">Bine ai revenit! Conectează-te la contul tău.</p>

      <label class="mt-8 block">
        Email
        <input
          v-model.trim="email"
          type="email"
          required
          autocomplete="username"
          placeholder="exemplu@email.ro"
          class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3 placeholder:text-field"
        />
      </label>

      <label class="mt-4 block">
        Parolă
        <input
          v-model="parola"
          type="password"
          required
          autocomplete="current-password"
          class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3"
        />
      </label>

      <p v-if="eroare" role="alert" class="mt-4 text-[15px] text-red-700">{{ eroare }}</p>

      <button type="submit" class="mt-8 h-12 w-full cursor-pointer rounded-lg bg-accent text-white">
        Autentificare
      </button>

      <div class="mt-6 border-t border-line pt-5 text-sm text-muted">
        <label class="flex items-center gap-3">
          Rol de test
          <select
            v-model="rol"
            class="h-10 flex-1 rounded-lg border border-field bg-white px-3 text-base text-ink"
            @change="alegeContDeTest"
          >
            <option value="" disabled>Alege rolul</option>
            <option value="proprietar">Proprietar</option>
            <option value="medic">Medic</option>
            <option value="receptioner">Recepție</option>
          </select>
        </label>
        <p class="mt-2 text-[13px] text-hint">Versiune demo: scrie orice parolă, nu este verificată.</p>
      </div>
    </form>
    <p class="text-[13px] text-hint">© 2026 Clinica Veterinară</p>
  </main>
</template>
