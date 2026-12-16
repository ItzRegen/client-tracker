<script setup>
import { reactive } from 'vue'

const props = defineProps({
  initialData: { type: Object, default: () => ({}) },
  submitLabel: { type: String, default: 'Uložiť' },
})

const emit = defineEmits(['submit'])

const form = reactive({
  name: props.initialData.name ?? '',
  subject: props.initialData.subject ?? '',
  body: props.initialData.body ?? '',
})

function handleSubmit() {
  emit('submit', { ...form })
}
</script>

<template>
  <form class="flex flex-col gap-3 rounded-lg border border-line bg-surface p-4" @submit.prevent="handleSubmit">
    <input v-model="form.name" required placeholder="Názov šablóny" class="field" />
    <input v-model="form.subject" required placeholder="Predmet e-mailu" class="field" />
    <textarea v-model="form.body" required placeholder="Text e-mailu" rows="8" class="field" />

    <p v-pre class="text-sm text-muted">
      Použi {{firma}} a {{mesto}}. Pri odosielaní sa nahradia údajmi z firmy.
    </p>

    <button type="submit" class="btn-primary">{{ submitLabel }}</button>
  </form>
</template>