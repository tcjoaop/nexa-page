<script setup>
import { ref, computed } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination, A11y, Keyboard } from 'swiper/modules'
import 'swiper/css'

/**
 * Dados da Gestão Nacional / Coordenação do Nexa Brasil.
 * Para adicionar fotos, salve os PNGs com fundo transparente em `public/team/`
 * e informe o caminho em `photo` (ex: '/team/joao-pedro.png').
 * Caso a imagem ainda não exista, o componente exibe as iniciais automaticamente.
 */
const coordinators = ref([
  {
    id: 'joao-pedro',
    name: 'João Pedro',
    role: 'Presidente',
    stateUnit: 'Nexa MG',
    photo: '/team/joao-pedro.png',
    bio: 'Lidera a estratégia nacional da Rede Nexa Brasil, articulando os núcleos estaduais e fortalecendo a conexão institucional com a Junior Achievement.',
    linkedin: '',
    instagram: ''
  },
  {
    id: 'luisa-blaszak',
    name: 'Luísa Blaszak',
    role: 'Vice-Presidente',
    stateUnit: 'Nexa RS',
    photo: '/team/luisa-blaszak.png',
    bio: 'Atua ao lado da presidência no acompanhamento das metas nacionais, governança da diretoria e suporte direto às lideranças estaduais.',
    linkedin: '',
    instagram: ''
  },
  {
    id: 'yan-oliver',
    name: 'Yan Oliver',
    role: 'Projetos',
    stateUnit: 'Nexa RJ',
    photo: '/team/yan-oliver.png',
    bio: 'Coordena o portfólio de projetos, programas e iniciativas práticas da rede, transformando ideias em experiências de impacto para jovens associados.',
    linkedin: '',
    instagram: ''
  },
  {
    id: 'joao-henrique',
    name: 'João Henrique',
    role: 'Rede',
    stateUnit: 'Nexa RS',
    photo: '/team/joao-henrique.png',
    bio: 'Responsável pela expansão, engajamento e saúde dos núcleos estaduais, apoiando a criação e consolidação de novas frentes pelo Brasil.',
    linkedin: '',
    instagram: ''
  },
  {
    id: 'gabriel-mota',
    name: 'Gabriel Mota',
    role: 'Comunicação',
    stateUnit: 'Nexa MA',
    photo: '/team/gabriel-mota.png',
    bio: 'Conduz o posicionamento, a identidade visual e os canais digitais do Nexa Brasil para amplificar histórias e oportunidades da juventude.',
    linkedin: '',
    instagram: ''
  }
])

const modules = [Navigation, Pagination, A11y, Keyboard]
const swiperInstance = ref(null)
const activeIndex = ref(0)
const prevBtnEl = ref(null)
const nextBtnEl = ref(null)

// Controla imagens que ainda não foram enviadas para exibir fallback limpo com iniciais
const brokenPhotos = ref({})

const activeCoordinator = computed(() => coordinators.value[activeIndex.value] || coordinators.value[0])

function onSwiper(swiper) {
  swiperInstance.value = swiper
  activeIndex.value = swiper.realIndex ?? swiper.activeIndex ?? 0
}

function onSlideChange(swiper) {
  activeIndex.value = swiper.realIndex ?? swiper.activeIndex ?? 0
}

function goToSlide(index) {
  if (!swiperInstance.value) return
  swiperInstance.value.slideTo(index)
}

function slidePrev() {
  swiperInstance.value?.slidePrev()
}

function slideNext() {
  swiperInstance.value?.slideNext()
}

function handleImageError(id) {
  brokenPhotos.value[id] = true
}

function getInitials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join('')
}
</script>

<template>
  <section
    aria-label="Gestão Nacional do Nexa Brasil"
    class="w-full bg-[#1E3D4B] text-white py-16 md:py-24 px-6 overflow-hidden"
  >
    <div class="max-w-6xl mx-auto">
      <!-- Cabeçalho da Seção -->
      <header class="text-center mb-12 md:mb-16">
        <p class="text-xs font-bold uppercase tracking-[0.25em] text-[#E2DC4A] mb-3">
          Nexa Brasil
        </p>
        <h1 class="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.08em] sm:tracking-[0.18em] text-white text-balance">
          COORDENAÇÃO NACIONAL
        </h1>
      </header>

      <!-- Carrossel Interativo com Setas Laterais -->
      <div class="relative flex items-center">
        <!-- Botão Anterior -->
        <button
          ref="prevBtnEl"
          type="button"
          aria-label="Coordenador anterior"
          :disabled="activeIndex === 0"
          @click="slidePrev"
          class="hidden sm:flex shrink-0 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-[#E2DC4A] text-white hover:text-[#1E3D4B] border border-white/20 items-center justify-center transition-[background-color,color,opacity] duration-200 disabled:opacity-30 disabled:pointer-events-none cursor-pointer mr-2 md:mr-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2DC4A]"
        >
          <svg aria-hidden="true" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        <!-- Swiper Container -->
        <div class="w-full min-w-0">
          <Swiper
            :modules="modules"
            :slides-per-view="1"
            :space-between="24"
            :centered-slides="true"
            :slide-to-clicked-slide="true"
            :grab-cursor="true"
            :keyboard="{ enabled: true }"
            :a11y="{ enabled: true }"
            :breakpoints="{
              768: {
                slidesPerView: 3,
                spaceBetween: 28
              }
            }"
            class="team-swiper cursor-grab active:cursor-grabbing py-4"
            @swiper="onSwiper"
            @slide-change="onSlideChange"
          >
            <SwiperSlide
              v-for="(person, index) in coordinators"
              :key="person.id"
              class="flex justify-center"
            >
              <article
                class="group flex flex-col items-center text-center transition-[transform,opacity] duration-300 select-none w-64"
                :class="
                  index === activeIndex
                    ? 'scale-100 opacity-100'
                    : 'scale-90 opacity-55 hover:opacity-80 cursor-pointer'
                "
              >
                <!-- Efeito Pop-Out: espaço extra no topo + círculo na base + recorte inferior -->
                <div class="relative w-56 h-72 flex items-end justify-center mb-5">
                  <!-- Camada de fundo (círculo) -->
                  <div
                    class="absolute bottom-0 w-56 h-56 rounded-full bg-[#274B5C] border shadow-lg transition-colors duration-300"
                    :class="
                      index === activeIndex
                        ? 'border-[#E2DC4A]/60 shadow-xl'
                        : 'border-white/15 group-hover:border-white/30'
                    "
                  />

                  <!-- Camada da foto (recorte apenas na base arredondada) -->
                  <div class="w-56 h-72 rounded-b-full overflow-hidden flex items-end justify-center relative z-10">
                    <img
                      v-if="person.photo && !brokenPhotos[person.id]"
                      :src="person.photo"
                      :alt="`${person.name} — ${person.role}`"
                      width="224"
                      height="288"
                      class="w-full h-auto object-contain object-bottom transition-transform duration-300 ease-out"
                      :class="
                        index === activeIndex
                          ? 'scale-105 -translate-y-2'
                          : 'group-hover:scale-105 group-hover:-translate-y-2'
                      "
                      draggable="false"
                      @error="handleImageError(person.id)"
                    />

                    <!-- Fallback elegante caso o PNG transparente ainda não esteja em public/team/ -->
                    <div
                      v-else
                      class="w-56 h-56 flex items-center justify-center transition-transform duration-300 ease-out"
                      :class="
                        index === activeIndex
                          ? 'scale-105 -translate-y-1'
                          : 'group-hover:scale-105 group-hover:-translate-y-1'
                      "
                    >
                      <span class="text-5xl font-black tracking-tight text-white/30">
                        {{ getInitials(person.name) }}
                      </span>
                    </div>
                  </div>
                </div>

                <!-- Nome dentro da tarja amarela -->
                <div class="inline-block bg-[#E2DC4A] text-[#1E3D4B] font-bold text-base sm:text-lg px-4 py-1 rounded-md shadow-xs mb-2">
                  {{ person.name }}
                </div>

                <!-- Cargo entre colchetes -->
                <p class="text-white font-bold italic text-sm sm:text-base tracking-wide mb-3">
                  [ {{ person.role }} ]
                </p>

                <!-- Rodapé do card: Nexa Brasil + pílula estadual -->
                <div class="flex items-center justify-center gap-2 text-xs text-white/80">
                  <span class="font-semibold tracking-wide">Nexa Brasil</span>
                  <span class="px-2.5 py-0.5 rounded-full border border-white/30 bg-white/5 text-white text-[11px] font-semibold">
                    {{ person.stateUnit }}
                  </span>
                </div>
              </article>
            </SwiperSlide>
          </Swiper>
        </div>

        <!-- Botão Próximo -->
        <button
          ref="nextBtnEl"
          type="button"
          aria-label="Próximo coordenador"
          :disabled="activeIndex === coordinators.length - 1"
          @click="slideNext"
          class="hidden sm:flex shrink-0 z-20 w-11 h-11 rounded-full bg-white/10 hover:bg-[#E2DC4A] text-white hover:text-[#1E3D4B] border border-white/20 items-center justify-center transition-[background-color,color,opacity] duration-200 disabled:opacity-30 disabled:pointer-events-none cursor-pointer ml-2 md:ml-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2DC4A]"
        >
          <svg aria-hidden="true" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      <!-- Controles Mobile (Setas) + Indicadores (Dots) -->
      <div class="mt-6 flex items-center justify-center gap-4">
        <button
          type="button"
          aria-label="Coordenador anterior"
          :disabled="activeIndex === 0"
          @click="slidePrev"
          class="sm:hidden w-11 h-11 rounded-full bg-white/10 text-white border border-white/20 flex items-center justify-center disabled:opacity-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2DC4A]"
        >
          <svg aria-hidden="true" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
        </button>

        <div class="flex items-center gap-3" role="tablist" aria-label="Selecionar coordenador">
          <button
            v-for="(person, index) in coordinators"
            :key="person.id"
            type="button"
            role="tab"
            :aria-label="`Ver ${person.name}`"
            :aria-selected="index === activeIndex"
            @click="goToSlide(index)"
            class="relative h-2.5 rounded-full transition-[width,background-color] duration-300 cursor-pointer before:content-[''] before:absolute before:-inset-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2DC4A]"
            :class="
              index === activeIndex
                ? 'w-8 bg-[#E2DC4A]'
                : 'w-2.5 bg-white/30 hover:bg-white/55'
            "
          />
        </div>

        <button
          type="button"
          aria-label="Próximo coordenador"
          :disabled="activeIndex === coordinators.length - 1"
          @click="slideNext"
          class="sm:hidden w-11 h-11 rounded-full bg-white/10 text-white border border-white/20 flex items-center justify-center disabled:opacity-30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2DC4A]"
        >
          <svg aria-hidden="true" class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
          </svg>
        </button>
      </div>

      <!-- Área de Descrição do Coordenador Ativo -->
      <div class="mt-10 md:mt-12 max-w-xl mx-auto">
        <Transition name="fade-slide" mode="out-in">
          <div
            :key="activeCoordinator.id"
            class="bg-[#274B5C]/70 border border-white/15 rounded-2xl p-6 sm:p-8 text-center shadow-lg"
          >
            <div class="flex flex-wrap items-center justify-center gap-2.5 mb-3">
              <span class="bg-[#E2DC4A] text-[#1E3D4B] font-bold text-sm px-3 py-0.5 rounded">
                {{ activeCoordinator.name }}
              </span>
              <span class="text-white font-bold italic text-sm">
                [ {{ activeCoordinator.role }} ]
              </span>
              <span class="px-2.5 py-0.5 rounded-full border border-white/30 text-white/90 text-xs font-semibold">
                {{ activeCoordinator.stateUnit }}
              </span>
            </div>

            <p class="text-[#E2E8F0] text-sm sm:text-base leading-relaxed max-w-xl mx-auto">
              {{ activeCoordinator.bio }}
            </p>

            <!-- Links sociais discretos (exibidos quando preenchidos) -->
            <div
              v-if="activeCoordinator.linkedin || activeCoordinator.instagram"
              class="mt-4 flex items-center justify-center gap-4 text-xs font-semibold text-white/75"
            >
              <a
                v-if="activeCoordinator.linkedin"
                :href="activeCoordinator.linkedin"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[#E2DC4A] transition-colors underline underline-offset-4"
              >
                LinkedIn
              </a>
              <a
                v-if="activeCoordinator.instagram"
                :href="activeCoordinator.instagram"
                target="_blank"
                rel="noopener noreferrer"
                class="hover:text-[#E2DC4A] transition-colors underline underline-offset-4"
              >
                Instagram
              </a>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </section>
</template>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 0.22s ease, transform 0.22s ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(8px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}
</style>
