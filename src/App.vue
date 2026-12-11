<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav class="flex gap-4 bg-slate-800 p-4 text-white">
    <RouterLink to="/">Prehľad</RouterLink>
    <RouterLink to="/companies">Firmy</RouterLink>
    <RouterLink to="/templates">Šablóny</RouterLink>
  </nav>

  <main class="mx-auto max-w-4xl p-4">
    <RouterView />
  </main>
</template>