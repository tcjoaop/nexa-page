<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <div class="min-h-screen overflow-x-clip bg-brand-white text-brand-navy antialiased selection:bg-brand-lime selection:text-brand-navy">
    <a
      href="#main-content"
      class="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-xl focus:bg-brand-navy focus:text-white focus:text-sm focus:font-bold focus:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime"
    >
      Pular para o conteúdo principal
    </a>
    <RouterView />
  </div>
</template>
