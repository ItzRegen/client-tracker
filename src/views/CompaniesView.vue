<script setup>
import { ref } from 'vue'
import { useCompaniesStore } from '../stores/companies'
import CompanyCard from '../components/CompanyCard.vue'
import CompanyForm from '../components/CompanyForm.vue'

const store = useCompaniesStore()
const showForm = ref(false)

function handleAdd(data) {
  store.addCompany(data)
  showForm.value = false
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

  <div class="divide-y divide-line rounded-lg border border-line">
    <CompanyCard
      v-for="company in store.companies"
      :key="company.id"
      :company="company"
      @remove="store.removeCompany"
    />
  </div>
</template>