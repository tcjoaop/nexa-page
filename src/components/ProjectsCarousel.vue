<script setup>
import { ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination, A11y, Keyboard } from 'swiper/modules'
import 'swiper/css'

/**
 * Principais projetos da Rede Nexa Brasil.
 * Para adicionar as fotos oficiais, salve `pdcn.webp` e `trilhas-nexa.webp` em `public/photos/`.
 * Caso a imagem ainda não exista, o card exibe um fundo institucional limpo como fallback.
 */
const projects = ref([
  {
    id: 'pdcn',
    tag: 'Evento Nacional',
    title: 'PDCN — Programa de Desenvolvimento e Capacitação do Nexa',
    description:
      'O principal encontro de formação e conexão da rede no Brasil. Reúne jovens associados de diversos estados para dias intensivos de capacitações práticas, troca de experiências entre núcleos, vivências de liderança e fortalecimento do propósito inquieto.',
    image: '/photos/projects/pdcn.webp',
    imageAlt: 'Participantes reunidos durante o PDCN do Nexa Brasil',
    ctaLabel: 'Saiba mais',
    ctaUrl: ''
  },
  {
    id: 'trilhas-nexa',
    tag: 'Capacitação Contínua',
    title: 'Trilhas Nexa',
    description:
      'Jornadas de aprendizagem estruturadas para acelerar o desenvolvimento pessoal e profissional de ex-alunos da JA. Com conteúdos práticos, mentorias e desafios reais, as Trilhas conectam jovens talentos às demandas atuais do mercado e do empreendedorismo.',
    image: '/photos/trilhas-nexa.webp',
    imageAlt: 'Jovens em atividade de capacitação das Trilhas Nexa',
    ctaLabel: 'Saiba mais',
    ctaUrl: ''
  }
])

const modules = [Navigation, Pagination, A11y, Keyboard]
const swiperInstance = ref(null)
const activeIndex = ref(0)
const brokenImages = ref({})

function onSwiper(swiper) {
  swiperInstance.value = swiper
  activeIndex.value = swiper.realIndex ?? swiper.activeIndex ?? 0
}

function onSlideChange(swiper) {
  activeIndex.value = swiper.realIndex ?? swiper.activeIndex ?? 0
}

function goToSlide(index) {
  swiperInstance.value?.slideTo(index)
}

function slidePrev() {
  swiperInstance.value?.slidePrev()
}

function slideNext() {
  swiperInstance.value?.slideNext()
}

function handleImageError(id) {
  brokenImages.value[id] = true
}
</script>

<template>
  <section
    aria-label="Nossos Projetos"
    class="w-full bg-gray-50/70 text-brand-navy py-12 md:py-16 px-6"
  >
    <div class="max-w-6xl mx-auto">
      <!-- Cabeçalho da Página -->
      <header class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-10">
        <div>
          <p class="text-xs font-bold uppercase tracking-[0.22em] text-brand-turquoise mb-2">
            Nexa Brasil
          </p>
          <h1 class="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-brand-navy">
            Nossos Projetos
          </h1>
        </div>

        <!-- Setas Desktop + Indicador de Arraste -->
        <div class="flex items-center gap-3 self-start sm:self-auto">
          <span class="hidden md:inline-block text-xs font-semibold text-brand-navy/60 mr-1">
            Arraste ou use as setas
          </span>
          <button
            type="button"
            aria-label="Projeto anterior"
            :disabled="activeIndex === 0"
            @click="slidePrev"
            class="w-11 h-11 rounded-full bg-white hover:bg-brand-aqua text-brand-navy hover:text-white border border-brand-navy/15 flex items-center justify-center shadow-xs transition-[background-color,color,opacity] duration-200 disabled:opacity-35 disabled:pointer-events-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua"
          >
            <svg aria-hidden="true" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Próximo projeto"
            :disabled="activeIndex === projects.length - 1"
            @click="slideNext"
            class="w-11 h-11 rounded-full bg-white hover:bg-brand-aqua text-brand-navy hover:text-white border border-brand-navy/15 flex items-center justify-center shadow-xs transition-[background-color,color,opacity] duration-200 disabled:opacity-35 disabled:pointer-events-none cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua"
          >
            <svg aria-hidden="true" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      </header>

      <!-- Carrossel Full-Bleed Arrastável -->
      <Swiper
        :modules="modules"
        :slides-per-view="1"
        :space-between="24"
        :grab-cursor="true"
        :keyboard="{ enabled: true }"
        :a11y="{ enabled: true }"
        class="projects-swiper cursor-grab active:cursor-grabbing rounded-3xl"
        @swiper="onSwiper"
        @slide-change="onSlideChange"
      >
        <SwiperSlide
          v-for="project in projects"
          :key="project.id"
        >
          <article class="relative w-full min-h-[430px] sm:min-h-[490px] md:min-h-[540px] rounded-3xl overflow-hidden bg-gradient-to-br from-[#1E3D4B] via-[#22404D] to-[#16303B] shadow-xl flex items-end select-none">
            <!-- Foto Full-Bleed -->
            <img
              v-if="project.image && !brokenImages[project.id]"
              :src="project.image"
              :alt="project.imageAlt"
              width="1200"
              height="675"
              class="absolute inset-0 w-full h-full object-cover"
              draggable="false"
              @error="handleImageError(project.id)"
            />

            <!-- Gradiente escuro na base para contraste e leitura nítida -->
            <div
              class="absolute inset-0 bg-gradient-to-t from-[#152C37] via-[#152C37]/75 via-45% to-transparent"
              aria-hidden="true"
            />

            <!-- Conteúdo do Projeto -->
            <div class="relative z-10 w-full p-7 sm:p-10 md:p-12 max-w-3xl">
              <span class="inline-flex items-center px-3 py-1 rounded-full bg-brand-lime text-brand-navy text-xs font-extrabold uppercase tracking-wider mb-4 shadow-xs">
                {{ project.tag }}
              </span>

              <h2 class="text-2xl sm:text-4xl md:text-5xl font-black text-white tracking-tight leading-tight mb-4">
                {{ project.title }}
              </h2>

              <p class="text-slate-100/95 text-sm sm:text-base md:text-lg leading-relaxed max-w-2xl">
                {{ project.description }}
              </p>

              <!-- Botão opcional (exibido apenas quando ctaUrl estiver preenchido) -->
              <div v-if="project.ctaUrl" class="mt-6">
                <a
                  :href="project.ctaUrl"
                  :target="project.ctaUrl.startsWith('http') ? '_blank' : '_self'"
                  rel="noopener noreferrer"
                  class="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-brand-aqua hover:bg-brand-turquoise text-white text-sm font-bold shadow-md transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>{{ project.ctaLabel || 'Saiba mais' }}</span>
                  <span aria-hidden="true">&rarr;</span>
                </a>
              </div>
            </div>
          </article>
        </SwiperSlide>
      </Swiper>

      <!-- Indicadores (Dots) Clicáveis -->
      <div class="mt-6 flex items-center justify-center gap-3" role="tablist" aria-label="Selecionar projeto">
        <button
          v-for="(project, index) in projects"
          :key="project.id"
          type="button"
          role="tab"
          :aria-label="`Ver ${project.title}`"
          :aria-selected="index === activeIndex"
          @click="goToSlide(index)"
          class="relative h-2.5 rounded-full transition-[width,background-color] duration-300 cursor-pointer before:content-[''] before:absolute before:-inset-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua"
          :class="
            index === activeIndex
              ? 'w-9 bg-brand-aqua'
              : 'w-2.5 bg-brand-navy/25 hover:bg-brand-navy/45'
          "
        />
      </div>
    </div>
  </section>
</template>
