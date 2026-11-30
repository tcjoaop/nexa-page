<script setup>
import TheHeader from '@/components/TheHeader.vue'
import ProjectsCarousel from '@/components/ProjectsCarousel.vue'
import TheFooter from '@/components/TheFooter.vue'
</script>

<template>
  <div class="flex flex-col min-h-screen bg-gray-50/70">
    <TheHeader />
    <main id="main-content" class="flex-1 flex items-center">
      <ProjectsCarousel />
    </main>
    <TheFooter />
  </div>
</template>
