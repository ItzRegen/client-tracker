<script setup>
import { reactive } from 'vue'

const props = defineProps({
  initialData: { type: Object, default: () => ({}) },
  submitLabel: { type: String, default: 'Uložiť' },
})

const emit = defineEmits(['submit'])

const form = reactive({
  name: props.initialData.name ?? '',
  email: props.initialData.email ?? '',
  city: props.initialData.city ?? '',
  status: props.initialData.status ?? 'new',
  note: props.initialData.note ?? '',
})

function handleSubmit() {
  emit('submit', { ...form })
}
</script>

<template>
  <form class="flex flex-col gap-3 rounded-lg border border-line bg-surface p-4" @submit.prevent="handleSubmit">
    <input v-model="form.name" required placeholder="Názov firmy" class="field" />
    <input v-model="form.email" type="email" placeholder="E-mail" class="field" />
    <input v-model="form.city" placeholder="Mesto" class="field" />

    <select v-model="form.status" class="field">
      <option value="new">Nová</option>
      <option value="contacted">Oslovená</option>
      <option value="agreed">Dohodnutá</option>
      <option value="rejected">Zamietnutá</option>
    </select>

    <textarea v-model="form.note" placeholder="Poznámka" rows="3" class="field" />

    <button type="submit" class="btn-primary">{{ submitLabel }}</button>
  </form>
</template>