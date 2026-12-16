<script setup>
import { ref, computed } from 'vue'
import { useCompaniesStore } from '../stores/companies'
import StatCard from '../components/StatCard.vue'
import CompanyCard from '../components/CompanyCard.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const store = useCompaniesStore()

const stats = [
  { key: 'new', label: 'Nové' },
  { key: 'contacted', label: 'Oslovené' },
  { key: 'agreed', label: 'Dohodnuté' },
  { key: 'rejected', label: 'Zamietnuté' },
]

const total = computed(() => store.companies.length)
const recent = computed(() => store.companies.slice(-3).reverse())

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
  <h1 class="mb-6 text-2xl font-bold">Prehľad</h1>

  <div class="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
    <StatCard
      v-for="stat in stats"
      :key="stat.key"
      :label="stat.label"
      :value="store.countByStatus[stat.key]"
    />
  </div>

  <div class="mb-3 flex items-center justify-between">
    <h2 class="font-semibold">Naposledy pridané</h2>
    <RouterLink to="/companies" class="text-sm text-accent hover:underline">
      Všetky firmy ({{ total }})
    </RouterLink>
  </div>

  <div v-if="recent.length" class="divide-y divide-line rounded-lg border border-line">
    <CompanyCard
      v-for="company in recent"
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

  <p v-else class="text-muted">
    Zatiaľ tu nie je žiadna firma.
    <RouterLink to="/companies" class="text-accent hover:underline">Pridaj prvú.</RouterLink>
  </p>
</template>