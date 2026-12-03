<script setup>
// Hero Section com recortes geométricos e foto com blend duotone
defineProps({
  title: {
    type: String,
    default: 'Conectando,\ninspirando e\ndesenvolvendo\njovens.'
  },
  heroImage: {
    type: String,
    default: '/photos/landing/group.webp'
  }
})
</script>

<template>
  <!-- ========================================== -->
  <!-- 2. HERO SECTION                            -->
  <!-- ========================================== -->
  <section class="relative bg-brand-aqua text-brand-white overflow-hidden">
    <!-- Foto em grupo no topo com gradiente azul subindo para transparente -->
    <div class="relative w-full h-[300px] sm:h-[400px] md:h-[480px] lg:h-[540px] overflow-hidden">
      <img
        alt="Foto da rede de jovens Nexa"
        class="w-full h-full object-cover object-[50%_45%]"
        fetchpriority="high"
        height="1080"
        :src="heroImage"
        width="1920"
      />
      <!-- Gradiente: 100% azul na base, fazendo fade out para transparente para cima -->
      <div class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-brand-aqua from-10% via-brand-aqua/65 via-45% to-transparent" />
    </div>

    <!-- Bloco 100% azul abaixo da foto para o título não tapar ninguém -->
    <div class="relative z-10 w-full bg-brand-aqua -mt-4 sm:-mt-6 pt-2 pb-12 sm:pb-16 md:pb-20 px-6">
      <div class="w-full max-w-6xl mx-auto flex flex-col items-start justify-end text-left">
        <h1 class="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-brand-white leading-[1.15] max-w-4xl tracking-tight drop-shadow-sm whitespace-pre-line text-balance">
          Conectando,<br />
          inspirando e<br />
          desenvolvendo<br />
          jovens.
        </h1>
      </div>
    </div>
  </section>
</template>
