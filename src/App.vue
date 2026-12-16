<script setup>
import { RouterLink, RouterView } from 'vue-router'
import SparklesTitle from './components/SparklesTitle.vue'
import Footer from './components/Footer.vue'
</script>

<template>
  <header class="border-b border-line">
    <div class="mx-auto flex max-w-4xl flex-col items-center px-4 pt-6">
      <RouterLink to="/" aria-label="Client Tracker, domov">
        <SparklesTitle text="Client Tracker" />
      </RouterLink>

      <nav class="flex gap-6 pb-4">
        <RouterLink to="/" class="nav-link">Prehľad</RouterLink>
        <RouterLink to="/companies" class="nav-link">Firmy</RouterLink>
        <RouterLink to="/templates" class="nav-link">Šablóny</RouterLink>
      </nav>
    </div>
  </header>

  <main class="mx-auto max-w-4xl px-4 pb-24 pt-8">
    <RouterView />
  </main>

  <Footer />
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