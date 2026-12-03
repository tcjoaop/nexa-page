<script setup>
import { ref, computed } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal.js'
import { BRAZIL_STATES } from '@/statesData.js'

const activeStateGroups = BRAZIL_STATES
  .filter((state) => state.status === 'ATIVO')
  .map((state) => ({
    id: `gerencia-${state.uf.toLowerCase()}`,
    label: `Gerência Nexa ${state.uf}`
  }))

const talentGroups = [
  ...activeStateGroups,
  { id: 'trilhas', label: 'Trilhas' },
  { id: 'times-coordenacao', label: 'Times de Coordenação' }
]

const activeGroup = ref('times-coordenacao')

/**
 * Talentos da Rede — histórias em destaque de associados do Nexa Brasil.
 */
const talents = ref([
  {
    id: 'maria-clara',
    group: 'times-coordenacao',
    name: 'Maria Clara',
    stateBadge: 'Nexa Brasil',
    category: 'Assessora de Operações Estratégicas',
    headline: 'Apoia a estruturação e o acompanhamento das operações estratégicas da Rede Nexa Brasil.',
    story:
      'Atua diretamente na organização dos processos internos, no acompanhamento de metas das frentes nacionais e no suporte estratégico às lideranças da rede.',
    quote: 'Organizar e conectar pessoas é o que transforma propósito em impacto real.',
    imageUrl: '/team/coord-team/maria-clara.png',
    socialUrl: ''
  }
])

const filteredTalents = computed(() =>
  talents.value.filter((talent) => talent.group === activeGroup.value)
)

const { isRevealed, observeElement } = useScrollReveal({
  threshold: 0.18,
  rootMargin: '0px 0px -60px 0px'
})

const brokenPhotos = ref({})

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
    aria-label="Talentos da Rede Nexa Brasil"
    class="w-full bg-[#16303B] text-white py-20 md:py-28 px-4 sm:px-6 border-t border-white/10 overflow-hidden"
  >
    <div class="max-w-7xl mx-auto">
      <!-- Cabeçalho da Seção -->
      <header class="text-center mb-10 md:mb-14">
        <p class="text-xs font-bold uppercase tracking-[0.25em] text-[#E2DC4A] mb-3">
          Histórias que Inspiram
        </p>
        <h2 class="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.08em] sm:tracking-[0.16em] text-white text-balance">
          TALENTOS DA REDE
        </h2>
      </header>

      <!-- Bolinhas Seletoras de Categoria -->
      <div
        class="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mb-14 md:mb-20"
        role="tablist"
        aria-label="Filtrar talentos por categoria"
      >
        <button
          v-for="group in talentGroups"
          :key="group.id"
          type="button"
          role="tab"
          :aria-selected="activeGroup === group.id"
          @click="activeGroup = group.id"
          class="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold tracking-wide border transition-all duration-200 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2DC4A]"
          :class="
            activeGroup === group.id
              ? 'bg-[#E2DC4A] text-[#16303B] border-[#E2DC4A] shadow-md'
              : 'bg-[#1D3C49]/50 text-white/40 border-white/10 hover:text-white/70 hover:border-white/25'
          "
        >
          <span
            class="w-2.5 h-2.5 rounded-full transition-colors duration-200"
            :class="activeGroup === group.id ? 'bg-[#16303B]' : 'bg-white/25'"
            aria-hidden="true"
          />
          {{ group.label }}
        </button>
      </div>

      <!-- Lista Alternada (Zig-Zag) -->
      <div v-if="filteredTalents.length > 0" class="space-y-20 md:space-y-28">
        <article
          v-for="(talent, index) in filteredTalents"
          :key="talent.id"
          :ref="(el) => observeElement(el, talent.id)"
          class="flex flex-col items-center gap-12 md:gap-16"
          :class="index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'"
        >
          <!-- Coluna da Foto Pop-Out -->
          <div class="w-full md:w-5/12 flex justify-center">
            <div class="relative w-64 h-80 sm:w-72 sm:h-88 flex items-end justify-center">
              <!-- Camada 1: Container de fundo arredondado com gradiente -->
              <div
                class="absolute bottom-0 w-64 h-64 sm:w-72 sm:h-72 rounded-3xl bg-gradient-to-t from-[#274B5C] to-[#2E5B70] border border-white/15 shadow-xl transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                :class="
                  isRevealed(talent.id)
                    ? 'opacity-100 scale-100'
                    : 'opacity-0 scale-90'
                "
              />

              <!-- Camada 2: Foto PNG recortada só na base, saltando pelo topo -->
              <div class="w-64 h-80 sm:w-72 sm:h-88 rounded-b-3xl overflow-hidden flex items-end justify-center relative z-10">
                <img
                  v-if="talent.imageUrl && !brokenPhotos[talent.id]"
                  :src="talent.imageUrl"
                  :alt="`${talent.name} — ${talent.stateBadge}`"
                  width="288"
                  height="352"
                  class="w-full h-auto object-contain object-bottom transition-[opacity,transform] duration-700 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  :class="
                    isRevealed(talent.id)
                      ? 'translate-y-0 scale-105 opacity-100'
                      : 'translate-y-10 scale-95 opacity-0'
                  "
                  loading="lazy"
                  @error="handleImageError(talent.id)"
                />

                <!-- Fallback com iniciais quando o PNG ainda não foi enviado -->
                <div
                  v-else
                  class="w-64 h-64 sm:w-72 sm:h-72 flex items-center justify-center transition-[opacity,transform] duration-700 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  :class="
                    isRevealed(talent.id)
                      ? 'translate-y-0 scale-105 opacity-100'
                      : 'translate-y-8 scale-95 opacity-0'
                  "
                >
                  <span class="text-6xl font-black tracking-tight text-white/25">
                    {{ getInitials(talent.name) }}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Coluna de Texto / Storytelling -->
          <div
            class="w-full md:w-7/12 flex flex-col items-start text-left transition-[opacity,transform] duration-700 delay-150 ease-[cubic-bezier(0.22,1,0.36,1)]"
            :class="
              isRevealed(talent.id)
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-6'
            "
          >
            <!-- Tags superiores: Unidade Estadual + Área/Tema -->
            <div class="flex flex-wrap items-center gap-2.5 mb-4">
              <span class="px-3 py-1 rounded-full border border-white/30 bg-white/5 text-white text-xs font-bold tracking-wide">
                {{ talent.stateBadge }}
              </span>
              <span class="px-3 py-1 rounded-full bg-[#274B5C] text-[#E2DC4A] text-xs font-bold uppercase tracking-wider">
                {{ talent.category }}
              </span>
            </div>

            <!-- Nome completo com destaque amarelo (#E2DC4A) -->
            <h3 class="text-2xl sm:text-3xl font-black text-white tracking-tight mb-3 flex items-center gap-3">
              <span class="w-1.5 h-7 rounded-full bg-[#E2DC4A] shrink-0" aria-hidden="true" />
              <span>{{ talent.name }}</span>
            </h3>

            <!-- Chamada curta em negrito -->
            <p class="text-base sm:text-lg font-bold text-[#E2DC4A] leading-snug mb-3 max-w-lg">
              {{ talent.headline }}
            </p>

            <!-- História curta -->
            <p class="text-slate-200 text-sm sm:text-base leading-relaxed max-w-lg mb-4">
              {{ talent.story }}
            </p>

            <!-- Citação opcional -->
            <blockquote
              v-if="talent.quote"
              class="border-l-2 border-[#E2DC4A] pl-4 italic text-sm sm:text-base text-white/80 max-w-lg mb-4"
            >
              “{{ talent.quote }}”
            </blockquote>

            <!-- Link discreto opcional -->
            <a
              v-if="talent.socialUrl"
              :href="talent.socialUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E2DC4A] hover:text-white transition-colors underline underline-offset-4"
            >
              <span>Ver trajetória</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </article>
      </div>

      <p
        v-else
        class="text-center text-white/55 text-sm sm:text-base py-12"
      >
        Em breve novos talentos desta categoria serão exibidos aqui.
      </p>
    </div>
  </section>
</template>
