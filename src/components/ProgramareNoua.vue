<script setup>
import { ref, computed } from "vue"
import { servicii } from "../data/servicii.js"
import { medici } from "../data/medici.js"
import { programMedici } from "../data/program_medici.js"
import { utilizatori } from "../data/utilizatori.js"
import { azi, oraAcum, inData, minute, adunaMinute, dataLunga } from "../utils/timp.js"

const props = defineProps({
  animale: { type: Array, required: true },
  programari: { type: Array, required: true },
  animalAles: { type: Number, default: null },
})
const emit = defineEmits(["adauga", "anuleaza"])

// What the user fills in; "" means nothing chosen yet
const animalId = ref(props.animalAles || "")
const serviciuId = ref("")
const medicId = ref("")
const data = ref("")
const ora = ref("")
const motiv = ref("")
const trimis = ref(false) // true after the appointment was sent

const serviciiActive = servicii.filter((s) => s.activ)

// The whole objects, found by the chosen ids
const animal = computed(() => props.animale.find((a) => a.id === animalId.value))
const serviciu = computed(() => servicii.find((s) => s.id === serviciuId.value))
const medic = computed(() => medici.find((m) => m.id === medicId.value))

// The doctor's working hours on the chosen day (undefined = does not work)
const program = computed(() =>
  programMedici.find(
    (p) => p.medic_id === medicId.value && p.zi_saptamana === inData(data.value).getDay()
  )
)

// The hour buttons: every 30 minutes, while the service still fits
const ore = computed(() => {
  if (!serviciu.value || !program.value) return []
  const lista = []
  const ultima = minute(program.value.ora_sfarsit) - serviciu.value.durata_minute
  for (let o = program.value.ora_start; minute(o) <= ultima; o = adunaMinute(o, 30)) {
    lista.push(o)
  }
  return lista
})

const numeMedic = function (m) {
  const u = utilizatori.find((u) => u.id === m.utilizator_id)
  return `Dr. ${u.prenume} ${u.nume}`
}

// The three checks below look at the hour in the form, or at the one they get

// Does the doctor have another appointment at that hour?
const esteOcupat = function (hhmm = ora.value) {
  if (!serviciu.value || !hhmm) return false
  const start = minute(hhmm)
  const sfarsit = start + serviciu.value.durata_minute
  return props.programari.some((p) =>
    p.medic_id === medicId.value && p.data === data.value && p.status !== "anulata" &&
    start < minute(p.ora_sfarsit) && sfarsit > minute(p.ora_start)
  )
}

// Is the hour outside the doctor's working hours?
const inAfaraProgramului = function (hhmm = ora.value) {
  if (!serviciu.value || !medic.value || !data.value || !hhmm) return false
  if (!program.value) return true
  const start = minute(hhmm)
  const sfarsit = start + serviciu.value.durata_minute
  return start < minute(program.value.ora_start) || sfarsit > minute(program.value.ora_sfarsit)
}

// Has the hour already passed?
const aTrecut = function (hhmm = ora.value) {
  if (!data.value || !hhmm) return false
  return data.value + hhmm <= azi() + oraAcum()
}

const alegeOra = function (hhmm) {
  ora.value = hhmm
  trimis.value = false
}

const trimite = function () {
  const programareNoua = {
    animal_id: animalId.value,
    medic_id: medicId.value,
    serviciu_id: serviciuId.value,
    data: data.value,
    ora_start: ora.value,
    ora_sfarsit: adunaMinute(ora.value, serviciu.value.durata_minute),
    motiv: motiv.value,
  }
  emit("adauga", programareNoua)
  ora.value = ""
  motiv.value = ""
  trimis.value = true
}
</script>

<template>
  <h1 class="text-2xl md:text-[28px]">Programare nouă</h1>
  <p class="mt-1 text-hint">Alege animalul, serviciul și ora care ți se potrivesc.</p>

  <form
    class="mt-6 grid items-start gap-6 xl:grid-cols-[1fr_356px]"
    @submit.prevent="trimite"
    @change="trimis = false"
  >
    <div class="grid gap-6 rounded-xl border border-line bg-white p-4 md:grid-cols-2 md:p-6">
      <label>
        Animal
        <select v-model="animalId" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3">
          <option value="" disabled>Alege animalul</option>
          <option v-for="a of animale" :key="a.id" :value="a.id">{{ a.nume }}</option>
        </select>
      </label>

      <label>
        Serviciu
        <select v-model="serviciuId" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3">
          <option value="" disabled>Alege serviciul</option>
          <option v-for="s of serviciiActive" :key="s.id" :value="s.id">{{ s.denumire }}</option>
        </select>
      </label>

      <label>
        Medic
        <select v-model="medicId" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3">
          <option value="" disabled>Alege medicul</option>
          <option v-for="m of medici" :key="m.id" :value="m.id">{{ numeMedic(m) }}</option>
        </select>
      </label>

      <label>
        Data
        <input
          v-model="data"
          type="date"
          required
          :min="azi()"
          class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3"
        />
      </label>

      <label>
        Ora
        <input v-model="ora" type="time" required class="mt-2 h-11 w-full rounded-lg border border-field bg-white px-3" />
      </label>

      <fieldset class="min-w-0 md:col-span-2">
        <legend>Ora disponibilă</legend>
        <p v-if="!serviciu || !medic || !data" class="mt-2 text-sm text-hint">
          Alege întâi serviciul, medicul și data.
        </p>
        <p v-else-if="!program" class="mt-2 text-sm text-hint">
          Medicul nu lucrează în ziua aleasă. Încearcă altă dată.
        </p>
        <div v-else class="mt-2 grid grid-cols-4 gap-2 md:flex md:flex-wrap">
          <button
            v-for="o of ore"
            :key="o"
            type="button"
            :disabled="esteOcupat(o) || aTrecut(o)"
            :aria-pressed="o === ora"
            class="h-10 cursor-pointer rounded-lg border text-[15px] disabled:cursor-not-allowed disabled:border-page disabled:bg-page disabled:text-field md:w-21"
            :class="o === ora ? 'border-accent bg-accent text-white' : 'border-field bg-white text-muted'"
            @click="alegeOra(o)"
          >
            {{ o }}
          </button>
        </div>

        <div role="alert" class="mt-2">
          <p v-if="esteOcupat()" class="text-red-700">Medicul are deja o programare la această oră.</p>
          <p v-else-if="inAfaraProgramului()" class="text-red-700">Medicul nu lucrează la această oră.</p>
          <p v-else-if="aTrecut()" class="text-red-700">Această oră a trecut deja.</p>
        </div>
      </fieldset>

      <label class="md:col-span-2">
        Motivul vizitei
        <textarea v-model="motiv" rows="4" class="mt-2 w-full rounded-lg border border-field bg-white p-3"></textarea>
      </label>
    </div>

    <div>
      <section class="rounded-xl border border-line bg-white p-6">
        <h2 class="text-xl">Rezumat</h2>
        <dl class="mt-5 grid grid-cols-[110px_1fr] gap-y-3 text-[15px]">
          <dt class="text-hint">Animal</dt>
          <dd>{{ animal ? animal.nume : "–" }}</dd>
          <dt class="text-hint">Serviciu</dt>
          <dd>{{ serviciu ? serviciu.denumire : "–" }}</dd>
          <dt class="text-hint">Medic</dt>
          <dd>{{ medic ? numeMedic(medic) : "–" }}</dd>
          <dt class="text-hint">Data</dt>
          <dd class="first-letter:uppercase">{{ data ? dataLunga(data) : "–" }}</dd>
          <dt class="text-hint">Ora</dt>
          <dd>{{ ora && serviciu ? `${ora} – ${adunaMinute(ora, serviciu.durata_minute)}` : "–" }}</dd>
        </dl>
        <p class="mt-5 flex items-center justify-between border-t border-line pt-4 text-[15px] text-hint">
          Cost estimat
          <span class="text-xl text-ink">{{ serviciu ? `${serviciu.pret} lei` : "–" }}</span>
        </p>
        <p class="mt-1 text-[13px] text-hint">Plata se face la clinică.</p>
      </section>

      <button
        type="submit"
        :disabled="esteOcupat() || inAfaraProgramului() || aTrecut() || !animalId"
        class="mt-6 h-12 w-full cursor-pointer rounded-lg bg-accent text-white disabled:cursor-not-allowed disabled:opacity-50"
      >
        Confirmă programarea
      </button>
      <p v-if="trimis" role="status" class="mt-4 rounded-lg bg-accent-soft p-3 text-center text-[15px]">
        Programarea a fost salvată.
      </p>
      <button type="button" class="mt-2 w-full cursor-pointer py-3 text-[15px] text-hint" @click="emit('anuleaza')">
        Anulează
      </button>
    </div>
  </form>
</template>
