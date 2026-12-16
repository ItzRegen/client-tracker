<script setup>
import { ref, computed } from 'vue'
import { useCompaniesStore } from '../stores/companies'
import CompanyCard from '../components/CompanyCard.vue'
import CompanyForm from '../components/CompanyForm.vue'
import SearchFilter from '../components/SearchFilter.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const store = useCompaniesStore()
const showForm = ref(false)
const search = ref('')
const statusFilter = ref('')

const filteredCompanies = computed(() => {
  const query = search.value.trim().toLowerCase()

  return store.companies.filter((company) => {
    const matchesStatus = !statusFilter.value || company.status === statusFilter.value
    const matchesText =
      !query ||
      company.name.toLowerCase().includes(query) ||
      company.city.toLowerCase().includes(query) ||
      company.email.toLowerCase().includes(query)

    return matchesStatus && matchesText
  })
})

function handleAdd(data) {
  store.addCompany(data)
  showForm.value = false
}

const showConfirm = ref(false)
const idToRemove = ref(null)
const companyToRemove = computed(() => store.getById(idToRemove.value))

function askRemove(id) {
  idToRemove.value = id
  showConfirm.value = true
}

function confirmRemove() {
  store.removeCompany(idToRemove.value)
}
</script>

<template>
  <div class="mb-6 flex items-center justify-between">
    <h1 class="text-2xl font-bold">Firmy</h1>
    <button class="btn-primary" @click="showForm = !showForm">
      {{ showForm ? 'Zrušiť' : 'Pridať firmu' }}
    </button>
  </div>

  <CompanyForm v-if="showForm" class="mb-6" submit-label="Pridať" @submit="handleAdd" />

  <SearchFilter v-model:search="search" v-model:status="statusFilter" class="mb-4" />

  <div v-if="filteredCompanies.length" class="divide-y divide-line rounded-lg border border-line">
    <CompanyCard
      v-for="company in filteredCompanies"
      :key="company.id"
      :company="company"
      @remove="askRemove"
    />
    <ConfirmDialog
      v-model="showConfirm"
      title="Zmazať firmu?"
      :message="`Firma ${companyToRemove?.name} sa natrvalo odstráni.`"
      confirm-label="Zmazať"
      @confirm="confirmRemove"
    />
  </div>

  <p v-else class="text-muted">Žiadna firma nezodpovedá hľadaniu.</p>
</template>