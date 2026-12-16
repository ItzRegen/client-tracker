<script setup>
import { ref, computed } from 'vue'
import { useTemplatesStore } from '../stores/templates'

const props = defineProps({
  company: { type: Object, required: true },
})

const emit = defineEmits(['sent'])

const templatesStore = useTemplatesStore()
const selectedId = ref(templatesStore.templates[0]?.id ?? '')

const selectedTemplate = computed(() =>
  templatesStore.templates.find((t) => t.id === selectedId.value),
)

function fillTemplate(text) {
  return text.replaceAll('{{firma}}', props.company.name).replaceAll('{{mesto}}', props.company.city)
}

const preview = computed(() => {
  if (!selectedTemplate.value) return null
  return {
    subject: fillTemplate(selectedTemplate.value.subject),
    body: fillTemplate(selectedTemplate.value.body),
  }
})

const mailtoLink = computed(() => {
  if (!preview.value) return ''
  const subject = encodeURIComponent(preview.value.subject)
  const body = encodeURIComponent(preview.value.body)
  return `mailto:${props.company.email}?subject=${subject}&body=${body}`
})
</script>

<template>
  <section class="rounded-lg border border-line bg-surface p-4">
    <h2 class="mb-3 font-semibold">Poslať e-mail</h2>

    <p v-if="!company.email" class="text-muted">
      Táto firma nemá vyplnený e-mail. Doplň ho vo formulári nižšie.
    </p>

    <p v-else-if="!templatesStore.templates.length" class="text-muted">
      Nemáš žiadnu šablónu.
      <RouterLink to="/templates" class="text-accent hover:underline">Vytvor ju.</RouterLink>
    </p>

    <div v-else class="flex flex-col gap-3">
      <select v-model="selectedId" class="field">
        <option v-for="template in templatesStore.templates" :key="template.id" :value="template.id">
          {{ template.name }}
        </option>
      </select>

      <div v-if="preview" class="rounded border border-line bg-bg p-3 text-sm">
        <p class="mb-2 font-semibold">{{ preview.subject }}</p>
        <pre class="whitespace-pre-wrap font-sans text-muted">{{ preview.body }}</pre>
      </div>

      <a :href="mailtoLink" class="btn-primary text-center" @click="emit('sent')">
        Otvoriť v e-mailovom klientovi
      </a>
    </div>
  </section>
</template>