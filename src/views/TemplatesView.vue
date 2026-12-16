<script setup>
import { ref, computed } from 'vue'
import { useTemplatesStore } from '../stores/templates'
import TemplateForm from '../components/TemplateForm.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const store = useTemplatesStore()
const showForm = ref(false)
const editingId = ref(null)

function handleAdd(data) {
  store.addTemplate(data)
  showForm.value = false
}

function handleUpdate(id, data) {
  store.updateTemplate(id, data)
  editingId.value = null
}

const showConfirm = ref(false)
const idToRemove = ref(null)
const templateToRemove = computed(() => store.templates.find((t) => t.id === idToRemove.value))

function askRemove(id) {
  idToRemove.value = id
  showConfirm.value = true
}
</script>

<template>
  <div class="mb-6 flex items-center justify-between">
    <h1 class="text-2xl font-bold">Šablóny e-mailov</h1>
    <button class="btn-primary" @click="showForm = !showForm">
      {{ showForm ? 'Zrušiť' : 'Pridať šablónu' }}
    </button>
  </div>

  <TemplateForm v-if="showForm" class="mb-6" submit-label="Pridať" @submit="handleAdd" />

  <div v-if="store.templates.length" class="divide-y divide-line rounded-lg border border-line">
    <div v-for="template in store.templates" :key="template.id" class="p-4">
      <TemplateForm
        v-if="editingId === template.id"
        :initial-data="template"
        submit-label="Uložiť zmeny"
        @submit="handleUpdate(template.id, $event)"
      />

      <div v-else class="flex items-start justify-between gap-4">
        <div class="min-w-0">
          <h2 class="font-semibold">{{ template.name }}</h2>
          <p class="truncate text-sm text-muted">{{ template.subject }}</p>
        </div>
        <div class="flex shrink-0 gap-4">
          <button class="text-accent hover:underline" @click="editingId = template.id">Upraviť</button>
          <button class="text-muted transition-colors hover:text-rose-300" @click="askRemove(template.id)">
            Zmazať
          </button>
          <ConfirmDialog
            v-model="showConfirm"
            title="Zmazať šablónu?"
            :message="`Šablóna ${templateToRemove?.name} sa natrvalo odstráni.`"
            confirm-label="Zmazať"
            @confirm="store.removeTemplate(idToRemove)"
          />
        </div>
      </div>
    </div>
  </div>

  <p v-else class="text-muted">Zatiaľ nemáš žiadnu šablónu. Pridaj prvú.</p>
</template>