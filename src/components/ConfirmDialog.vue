<script setup>
const open = defineModel({ type: Boolean, default: false })

defineProps({
  title: { type: String, default: 'Naozaj?' },
  message: { type: String, default: '' },
  confirmLabel: { type: String, default: 'Potvrdiť' },
})

const emit = defineEmits(['confirm'])

function confirm() {
  emit('confirm')
  open.value = false
}
</script>

<template>
  <div
    v-if="open"
    class="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
    @click.self="open = false"
  >
    <div role="dialog" aria-modal="true" class="w-full max-w-sm rounded-lg border border-line bg-surface p-5">
      <h2 class="text-lg font-semibold">{{ title }}</h2>
      <p class="mt-2 text-muted">{{ message }}</p>

      <div class="mt-5 flex justify-end gap-3">
        <button class="px-3 py-2 text-muted transition-colors hover:text-text" @click="open = false">
          Zrušiť
        </button>
        <button class="rounded-md bg-rose-500 px-3 py-2 font-semibold text-white hover:bg-rose-400" @click="confirm">
          {{ confirmLabel }}
        </button>
      </div>
    </div>
  </div>
</template>