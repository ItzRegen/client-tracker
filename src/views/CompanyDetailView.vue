<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useCompaniesStore } from '../stores/companies'
import CompanyForm from '../components/CompanyForm.vue'
import StatusBadge from '../components/StatusBadge.vue'
import EmailPanel from '../components/EmailPanel.vue'
import ConfirmDialog from '../components/ConfirmDialog.vue'

const props = defineProps({
  id: { type: String, required: true },
})

const store = useCompaniesStore()
const router = useRouter()
const showConfirm = ref(false)

const company = computed(() => store.getById(props.id))

function handleSave(data) {
  store.updateCompany(props.id, data)
  router.push({ name: 'companies' })
}

function handleRemove() {
  store.removeCompany(props.id)
  router.push({ name: 'companies' })
}

function handleSent() {
  if (company.value.status === 'new') {
    store.updateCompany(props.id, { status: 'contacted' })
  }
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

    <EmailPanel :company="company" class="mb-6" @sent="handleSent" />

    <CompanyForm
      :key="company.id + company.status"
      :initial-data="company"
      submit-label="Uložiť zmeny"
      @submit="handleSave"
    />

    <button class="mt-4 text-muted transition-colors hover:text-rose-300" @click="showConfirm = true">
      Zmazať firmu
    </button>

    <ConfirmDialog
      v-model="showConfirm"
      title="Zmazať firmu?"
      :message="`Firma ${company.name} sa natrvalo odstráni.`"
      confirm-label="Zmazať"
      @confirm="handleRemove"
    />
  </div>

  <div v-else>
    <p class="mb-2 text-muted">Firma sa nenašla.</p>
    <RouterLink to="/companies" class="text-accent hover:underline">Späť na zoznam firiem</RouterLink>
  </div>
</template>