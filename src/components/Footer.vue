<script setup>
const year = new Date().getFullYear()
</script>

<template>
  <footer class="fixed inset-x-0 bottom-0 border-t border-line bg-bg">
    <div class="mx-auto flex max-w-4xl items-center justify-between gap-4 px-4 py-3 text-sm text-muted">
      <p>© {{ year }} Client Tracker</p>
      <a
        href="https://github.com/ItzRegen/client-tracker"
        target="_blank"
        class="transition-colors hover:text-text"
      >
        GitHub
      </a>
    </div>
  </footer>
</template>