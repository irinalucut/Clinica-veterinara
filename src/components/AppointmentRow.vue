<script setup>
import StatusBadge from "./StatusBadge.vue"

defineProps({
  programare: { type: Object, required: true },
  esteMedic: { type: Boolean, default: false },
})
const emit = defineEmits(["checkin", "incepe"])
</script>

<template>
  <tr class="border-t border-line">
    <td class="px-4 py-4 md:px-6">{{ programare.ora_start }}</td>
    <td class="py-4 pr-2">
      {{ programare.animal.nume }} · {{ programare.animal.specie }}
      <!-- On a phone the Motiv column is hidden, so it goes here -->
      <p class="text-[13px] text-hint md:hidden">{{ programare.motiv }}</p>
    </td>
    <td class="hidden py-4 pr-2 md:table-cell">{{ programare.proprietar.prenume }} {{ programare.proprietar.nume }}</td>
    <td class="hidden py-4 pr-2 md:table-cell">{{ programare.motiv }}</td>
    <td class="py-4 pr-4">
      <div class="flex flex-col items-start gap-2 md:flex-row md:items-center md:justify-between">
        <StatusBadge :status="programare.status" />
        <button
          v-if="programare.status === 'confirmata'"
          type="button"
          class="h-9 cursor-pointer rounded-lg border border-accent bg-white px-4 text-sm text-accent hover:bg-page"
          @click="emit('checkin', programare.id)"
        >
          Check-in
        </button>
        <button
          v-if="esteMedic && programare.status === 'sosit'"
          type="button"
          class="cursor-pointer rounded-lg border border-accent bg-white px-4 py-2 text-sm text-accent hover:bg-page"
          @click="emit('incepe', programare.id)"
        >
          Începe consultația
        </button>
      </div>
    </td>
  </tr>
</template>
