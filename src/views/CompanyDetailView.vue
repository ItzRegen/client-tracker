<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCompaniesStore } from '../stores/companies'
import CompanyForm from '../components/CompanyForm.vue'
import StatusBadge from '../components/StatusBadge.vue'

const props = defineProps({
  id: { type: String, required: true },
})

const store = useCompaniesStore()
const router = useRouter()

const company = computed(() => store.getById(props.id))

function handleSave(data) {
  store.updateCompany(props.id, data)
  router.push({ name: 'companies' })
}

function handleRemove() {
  store.removeCompany(props.id)
  router.push({ name: 'companies' })
}
</script>

<template>
  <div v-if="company">
    <RouterLink to="/companies" class="text-sm text-muted transition-colors hover:text-text">
      Späť na firmy
    </RouterLink>

    <div class="mb-6 mt-3 flex items-center justify-between gap-4">
      <h1 class="text-2xl font-bold">{{ company.name }}</h1>
      <StatusBadge :status="company.status" />
    </div>

    <CompanyForm
      :key="company.id"
      :initial-data="company"
      submit-label="Uložiť zmeny"
      @submit="handleSave"
    />

    <button class="mt-4 text-muted transition-colors hover:text-rose-300" @click="handleRemove">
      Zmazať firmu
    </button>
  </div>

  <div v-else>
    <p class="mb-2 text-muted">Firma sa nenašla.</p>
    <RouterLink to="/companies" class="text-accent hover:underline">Späť na zoznam firiem</RouterLink>
  </div>
</template>