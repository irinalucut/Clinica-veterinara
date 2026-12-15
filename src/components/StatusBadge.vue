<script setup>
defineProps({ status: { type: String, required: true } })

// Text and colours (from the mockups) of each status in the data
const statusuri = {
  ceruta: { text: "Cerută", culori: "border-field bg-white text-muted" },
  confirmata: { text: "Confirmată", culori: "border-accent-soft bg-accent-soft text-ink" },
  sosit: { text: "Sosit", culori: "border-accent bg-accent text-white" },
  in_desfasurare: { text: "În desfășurare", culori: "border-accent bg-white text-accent" },
  finalizata: { text: "Finalizată", culori: "border-page bg-page text-muted" },
  anulata: { text: "Anulată", culori: "border-page bg-page text-hint line-through" },
}
</script>

<template>
  <span class="rounded-full border px-3 py-0.5 text-[13px] whitespace-nowrap" :class="statusuri[status].culori">
    {{ statusuri[status].text }}
  </span>
</template>
