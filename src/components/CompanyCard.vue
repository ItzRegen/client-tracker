<script setup>
import StatusBadge from './StatusBadge.vue'

defineProps({
  company: { type: Object, required: true },
})

const emit = defineEmits(['remove'])
</script>

<template>
  <div class="flex items-center justify-between gap-4 px-4 py-3 transition-colors hover:bg-surface">
    <div class="min-w-0">
      <h2 class="truncate font-semibold">{{ company.name }}</h2>
      <p class="truncate text-sm text-muted">{{ company.city }}, {{ company.email }}</p>
    </div>
    <div class="flex shrink-0 items-center gap-4">
      <StatusBadge :status="company.status" />
      <RouterLink :to="`/companies/${company.id}`" class="text-accent hover:underline">Detail</RouterLink>
      <button class="text-muted transition-colors hover:text-rose-300" @click="emit('remove', company.id)">
        Zmazať
      </button>
    </div>
  </div>
</template>