<script setup>
import { useCompaniesStore } from '../stores/companies'

const store = useCompaniesStore()
</script>

<template>
  <h1 class="text-2xl font-bold">Firmy</h1>
  <ul>
    <li v-for="company in store.companies" :key="company.id">
      {{ company.name }} ({{ company.status }})
    </li>
  </ul>
</template>