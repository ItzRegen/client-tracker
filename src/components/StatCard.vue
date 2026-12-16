<script setup>
defineProps({
  label: { type: String, required: true },
  value: { type: Number, required: true },
})
</script>

<template>
  <div class="rounded-lg border border-line bg-surface p-4">
    <p class="text-sm text-muted">{{ label }}</p>
    <p class="mt-1 text-3xl font-bold">{{ value }}</p>
  </div>
</template>