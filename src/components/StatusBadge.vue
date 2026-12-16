<script setup>
import { computed } from 'vue'

const props = defineProps({
  status: { type: String, required: true },
})

const labels = {
  new: 'Nová',
  contacted: 'Oslovená',
  agreed: 'Dohodnutá',
  rejected: 'Zamietnutá',
}

const colors = {
  new: 'bg-sky-400/10 text-sky-300',
  contacted: 'bg-amber-400/10 text-amber-300',
  agreed: 'bg-emerald-400/10 text-emerald-300',
  rejected: 'bg-rose-400/10 text-rose-300',
}

const label = computed(() => labels[props.status])
const color = computed(() => colors[props.status])
</script>

<template>
  <span class="rounded-full px-2 py-1 text-xs font-semibold" :class="color">
    {{ label }}
  </span>
</template>