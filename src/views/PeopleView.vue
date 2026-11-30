<script setup>
import TheHeader from '@/components/TheHeader.vue'
import TeamCarousel from '@/components/TeamCarousel.vue'
import TalentsShowcase from '@/components/TalentsShowcase.vue'
import TheFooter from '@/components/TheFooter.vue'
</script>

<template>
  <div class="flex flex-col min-h-screen bg-[#1E3D4B]">
    <TheHeader />
    <main class="flex-1">
      <TeamCarousel />
      <TalentsShowcase />
    </main>
    <TheFooter />
  </div>
</template>
