import { ref, watch } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'client-tracker-templates'

function loadTemplates() {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved) return JSON.parse(saved)

  return [
    {
      id: '1',
      name: 'Prvé oslovenie',
      subject: 'Webstránka pre {{firma}}',
      body:
        'Dobrý deň,\n\nvolám sa [Vaše meno] a venujem sa tvorbe webstránok. ' +
        'Pri hľadaní firiem v meste {{mesto}} som narazil na {{firma}} a rád by som vám ponúkol jednoduchý web.\n\n' +
        'Ak máte záujem, odpíšte mi na tento e-mail.\n\nS pozdravom\n[Vaše meno]',
    },
  ]
}

export const useTemplatesStore = defineStore('templates', () => {
  const templates = ref(loadTemplates())

  function addTemplate(data) {
    templates.value.push({ id: Date.now().toString(), ...data })
  }

  function updateTemplate(id, data) {
    const index = templates.value.findIndex((t) => t.id === id)
    if (index !== -1) templates.value[index] = { ...templates.value[index], ...data }
  }

  function removeTemplate(id) {
    templates.value = templates.value.filter((t) => t.id !== id)
  }

  watch(templates, (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  }, { deep: true })

  return { templates, addTemplate, updateTemplate, removeTemplate }
})