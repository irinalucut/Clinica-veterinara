<script setup>
import { ref, computed } from "vue"
import { animale } from "./data/animale.js"
import { programari } from "./data/programari.js"
import { medici } from "./data/medici.js"
import LoginForm from "./components/LoginForm.vue"
import AppHeader from "./components/AppHeader.vue"
import RoleMenu from "./components/RoleMenu.vue"
import AnimaleleMele from "./components/AnimaleleMele.vue"
import ProgramareNoua from "./components/ProgramareNoua.vue"
import ProgramulZilei from "./components/ProgramulZilei.vue"

// Shared state
const utilizator = ref(null) // who is logged in; null = nobody
const ecran = ref("")
const listaAnimale = ref(animale)
const listaProgramari = ref(programari)
const animalAles = ref(null) // id of the animal chosen on its card

// First screen of each role
const ecranPrincipal = { proprietar: "animale", medic: "program", receptioner: "program" }

// The role comes from the logged in user, nobody can choose another one
const rol = computed(() => (utilizator.value ? utilizator.value.rol : ""))

// An owner sees only their own animals; the clinic sees all of them
const animaleVizibile = computed(() => {
  if (rol.value !== "proprietar") return listaAnimale.value
  return listaAnimale.value.filter((a) => a.proprietar_id === utilizator.value.id)
})

// A doctor sees only their own appointments; reception sees all of them
const programariVizibile = computed(() => {
  if (rol.value !== "medic") return listaProgramari.value
  const medic = medici.find((m) => m.utilizator_id === utilizator.value.id)
  return listaProgramari.value.filter((p) => p.medic_id === medic.id)
})

function conecteaza(cont) {
  utilizator.value = cont
  animalAles.value = null
  ecran.value = ecranPrincipal[cont.rol] || "" // "" = this role has no screens yet
}

function deconecteaza() {
  utilizator.value = null
}

function programeazaAnimal(id) {
  animalAles.value = id
  ecran.value = "programare"
}

function adaugaAnimal(animalNou) {
  listaAnimale.value.push({
    ...animalNou,
    id: listaAnimale.value.length + 1,
    proprietar_id: utilizator.value.id,
  })
}

function adaugaProgramare(programareNoua) {
  listaProgramari.value.push({
    ...programareNoua,
    id: listaProgramari.value.length + 1,
    status: rol.value === "proprietar" ? "ceruta" : "confirmata",
  })
}

function schimbaStatus(id, status) {
  const programare = listaProgramari.value.find((p) => p.id === id)
  programare.status = status
}

function faCheckin(id) {
  schimbaStatus(id, "sosit")
}

function incepeConsultatia(id) {
  schimbaStatus(id, "in_desfasurare")
}
</script>

<template>
  <LoginForm v-if="!utilizator" @conecteaza="conecteaza" />

  <div v-else class="flex min-h-screen flex-col bg-page text-ink">
    <AppHeader :utilizator="utilizator" />

    <div class="flex flex-1">
      <RoleMenu v-model:ecran="ecran" :rol="rol" @deconecteaza="deconecteaza" />

      <main class="min-w-0 flex-1 p-4 pb-20 md:p-10">
        <AnimaleleMele
          v-if="ecran === 'animale'"
          :animale="animaleVizibile"
          :programari="listaProgramari"
          @programeaza="programeazaAnimal"
          @adauga="adaugaAnimal"
        />
        <ProgramareNoua
          v-else-if="ecran === 'programare'"
          :animale="animaleVizibile"
          :programari="listaProgramari"
          :animal-ales="animalAles"
          @adauga="adaugaProgramare"
          @anuleaza="ecran = ecranPrincipal[rol]"
        />
        <ProgramulZilei
          v-else-if="ecran === 'program'"
          :animale="listaAnimale"
          :programari="programariVizibile"
          :este-medic="rol === 'medic'"
          @checkin="faCheckin"
          @incepe="incepeConsultatia"
        />
        <p v-else class="text-hint">Ecranele pentru rolul tău nu sunt gata încă.</p>
      </main>
    </div>
  </div>
</template>
