<script setup>
const search = defineModel('search', { type: String, default: '' })
const status = defineModel('status', { type: String, default: '' })
</script>

<template>
  <div class="flex flex-col gap-3 sm:flex-row">
    <input v-model="search" placeholder="Hľadať podľa názvu, mesta alebo e-mailu" class="field" />
    <select v-model="status" class="field sm:w-48">
      <option value="">Všetky stavy</option>
      <option value="new">Nová</option>
      <option value="contacted">Oslovená</option>
      <option value="agreed">Dohodnutá</option>
      <option value="rejected">Zamietnutá</option>
    </select>
  </div>
</template>