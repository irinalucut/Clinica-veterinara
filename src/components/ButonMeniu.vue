<script setup>
// activ: true when this button's screen is the one on the page
defineProps({ activ: Boolean })
</script>

<template>
  <button
    type="button"
    class="flex-1 cursor-pointer border-t-3 px-1 py-3 text-sm md:flex-none md:border-t-0 md:border-l-3 md:px-3 md:text-left md:text-base"
    :class="activ ? 'border-accent bg-page text-accent' : 'border-transparent text-muted hover:bg-page'"
    :aria-current="activ ? 'page' : null"
  >
    <slot />
  </button>
</template>
