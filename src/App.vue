<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <header class="border-b border-line">
    <nav class="mx-auto flex max-w-4xl items-center gap-6 px-4 py-4">
      <span class="mr-4 text-lg font-bold">Client Tracker</span>
      <RouterLink to="/" class="nav-link">Prehľad</RouterLink>
      <RouterLink to="/companies" class="nav-link">Firmy</RouterLink>
      <RouterLink to="/templates" class="nav-link">Šablóny</RouterLink>
    </nav>
  </header>

  <main class="mx-auto max-w-4xl px-4 py-8">
    <RouterView />
  </main>
</template>

<style scoped>
.nav-link {
  color: var(--color-muted);
  transition: color 0.15s;
}
.nav-link:hover,
.nav-link.router-link-active {
  color: var(--color-text);
}
</style>