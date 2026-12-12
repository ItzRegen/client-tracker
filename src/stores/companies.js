import { ref, computed, watch } from 'vue'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'client-tracker-companies'

function loadCompanies() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch {
  }
  return [
    { id: '1', name: 'Kaderníctvo Lucia', email: 'info@lucia.example', city: 'Hlohovec', status: 'new', note: '' },
    { id: '2', name: 'Autoservis Novák', email: 'servis@novak.example', city: 'Trnava', status: 'contacted', note: 'Poslaný prvý e-mail' },
  ]
}

export const useCompaniesStore = defineStore('companies', () => {
  const companies = ref(loadCompanies())

  const countByStatus = computed(() => {
    const counts = { new: 0, contacted: 0, agreed: 0, rejected: 0 }
    companies.value.forEach((c) => counts[c.status]++)
    return counts
  })

  function getById(id) {
    return companies.value.find((c) => c.id === id)
  }

  function addCompany(data) {
    companies.value.push({ id: crypto.randomUUID(), ...data })
  }

  function updateCompany(id, data) {
    const index = companies.value.findIndex((c) => c.id === id)
    if (index !== -1) companies.value[index] = { ...companies.value[index], ...data }
  }

  function removeCompany(id) {
    companies.value = companies.value.filter((c) => c.id !== id)
  }

  watch(companies, (value) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(value))
  }, { deep: true })

  return { companies, countByStatus, getById, addCompany, updateCompany, removeCompany }
})