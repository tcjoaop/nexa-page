<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { BRAZIL_STATES } from '@/statesData.js'

const router = useRouter()
const states = ref(BRAZIL_STATES)

const hoveredState = ref(null)
const selectedUfMobile = ref('')

const activeCount = computed(() => states.value.filter(s => s.status === 'ATIVO').length)
const expandingCount = computed(() => states.value.filter(s => s.status === 'EXPANSAO').length)
const sortedStates = computed(() =>
  [...states.value].sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
)

function hoverState(state) {
  hoveredState.value = state
}

function clearHover() {
  hoveredState.value = null
}

function navigateToState(state) {
  const targetRoute = `/${state.uf.toLowerCase()}`
  router.push(targetRoute)
}

function handleMobileStateChange() {
  if (!selectedUfMobile.value) return
  router.push(`/${selectedUfMobile.value.toLowerCase()}`)
}

function statusLabel(status) {
  if (status === 'ATIVO') return 'Núcleo Ativo'
  if (status === 'EXPANSAO') return 'Em Expansão'
  return 'Sem Núcleo'
}
</script>

<template>
  <section class="w-full py-16 md:py-24 px-4 sm:px-6 bg-brand-white border-t border-gray-100" id="mapa-nucleos">
    <div class="max-w-5xl mx-auto flex flex-col items-center">
      
      <!-- Bloco de Título e Apresentação -->
      <div class="text-center max-w-2xl mx-auto mb-8 md:mb-12">
        <div class="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-brand-lime/25 border border-brand-lime text-brand-navy text-xs font-bold uppercase tracking-wider mb-4 shadow-2xs">
          <span class="w-2 h-2 rounded-full bg-brand-navy animate-pulse motion-reduce:animate-none"></span>
          <span>Rede Nacional de Líderes</span>
        </div>
        <h2 class="text-3xl sm:text-4xl md:text-5xl font-black text-brand-navy tracking-tight leading-tight mb-3 text-balance">
          Núcleos Nexa pelo <span class="text-brand-aqua">Brasil</span>
        </h2>
        <p class="text-base sm:text-lg font-medium text-brand-navy/75 leading-relaxed">
          Toque ou selecione o seu estado para conhecer a diretoria, projetos locais e oportunidades de desenvolvimento.
        </p>
      </div>

      <!-- Card Principal do Mapa Interativo com Tokens Oficiais da Marca -->
      <div class="w-full bg-brand-white rounded-2xl border border-brand-navy/10 shadow-xl overflow-hidden flex flex-col">
        
        <!-- Barra Superior do Card: Status & Estado sob Foco (apenas no hover) -->
        <div class="px-5 py-4 md:px-8 md:py-5 min-h-[76px] border-b border-brand-navy/10 bg-gray-50/70 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          
          <!-- Indicadores em Pílulas -->
          <div class="flex items-center gap-4 sm:gap-6 flex-wrap text-xs md:text-sm">
            <div class="flex items-center gap-2">
              <span class="w-3.5 h-3.5 rounded-full bg-brand-aqua shadow-sm"></span>
              <span class="text-brand-navy/80"><strong class="text-brand-navy font-bold">{{ activeCount }}</strong> Ativos</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-3.5 h-3.5 rounded-full bg-brand-lime shadow-sm"></span>
              <span class="text-brand-navy/80"><strong class="text-brand-navy font-bold">{{ expandingCount }}</strong> Em Expansão</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-3.5 h-3.5 rounded-full bg-gray-200 border border-gray-300"></span>
              <span class="text-brand-navy/80">Sem Núcleo</span>
            </div>
          </div>

          <!-- Foco no Estado ao passar o mouse -->
          <div
            v-if="hoveredState"
            class="flex items-center justify-between gap-3 bg-brand-white px-4 py-2 rounded-xl border border-brand-navy/10 shadow-sm self-stretch sm:self-auto transition-all"
          >
            <div class="flex items-center gap-3">
              <div
                class="w-10 h-10 rounded-lg flex items-center justify-center font-black text-sm text-brand-navy shadow-inner shrink-0"
                :class="{
                  'bg-brand-aqua text-white': hoveredState.status === 'ATIVO',
                  'bg-brand-lime text-brand-navy': hoveredState.status === 'EXPANSAO',
                  'bg-gray-200 text-brand-navy/60': hoveredState.status === 'INATIVO'
                }"
              >
                {{ hoveredState.uf }}
              </div>
              <div class="flex flex-col leading-tight">
                <span class="text-sm font-bold text-brand-navy">{{ hoveredState.name }}</span>
                <span class="text-xs text-brand-navy/70">
                  Região {{ hoveredState.region }} • {{ statusLabel(hoveredState.status) }}
                  <template v-if="hoveredState.members > 0">
                    • <strong>{{ hoveredState.members }}</strong> {{ hoveredState.members === 1 ? 'associado' : 'associados' }}
                  </template>
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Seletor Rápido Mobile (garante precisão de toque em estados pequenos como DF, SE, AL, RJ, ES) -->
        <div class="md:hidden px-5 py-4 border-b border-brand-navy/10 bg-white">
          <label
            for="mobile-state-select"
            class="block text-xs font-bold uppercase tracking-wider text-brand-navy/75 mb-2"
          >
            Acesso rápido por estado
          </label>
          <select
            id="mobile-state-select"
            v-model="selectedUfMobile"
            @change="handleMobileStateChange"
            class="w-full min-h-[44px] px-3.5 py-2.5 rounded-xl border border-brand-navy/20 bg-white text-base font-semibold text-brand-navy focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua"
          >
            <option value="" disabled>Selecione seu estado…</option>
            <option
              v-for="state in sortedStates"
              :key="state.uf"
              :value="state.uf"
            >
              {{ state.name }} ({{ state.uf }}) — {{ statusLabel(state.status) }}
            </option>
          </select>
        </div>

        <!-- Área do Mapa Vetorial Proporcional Oficial do IBGE -->
        <div class="relative w-full p-4 sm:p-8 flex flex-col items-center justify-center bg-gray-50/30 select-none">
          <svg
            viewBox="0 0 800 820"
            role="img"
            aria-label="Mapa interativo dos Núcleos Nexa no Brasil"
            class="w-full max-w-[620px] h-auto filter drop-shadow-md transition-[filter] duration-300"
            xmlns="http://www.w3.org/2000/svg"
            @mouseleave="clearHover"
          >
            <g class="states-layer">
              <path
                v-for="state in states"
                :key="state.uf"
                :d="state.d"
                role="button"
                tabindex="0"
                :aria-label="`${state.name} (${state.uf}) — ${statusLabel(state.status)}`"
                :class="[
                  'state-polygon cursor-pointer transition-[fill,stroke,filter] duration-200 focus:outline-none',
                  state.status === 'ATIVO' ? 'fill-brand-aqua hover:fill-brand-turquoise' : '',
                  state.status === 'EXPANSAO' ? 'fill-brand-lime hover:fill-[#a8be44]' : '',
                  state.status === 'INATIVO' ? 'fill-gray-200 hover:fill-gray-300' : '',
                  state.uf === hoveredState?.uf ? 'stroke-brand-navy stroke-[2.5] filter drop-shadow-lg' : 'stroke-white stroke-[1.2]'
                ]"
                @mouseenter="hoverState(state)"
                @focus="hoverState(state)"
                @blur="clearHover"
                @click="navigateToState(state)"
                @keydown.enter.prevent="navigateToState(state)"
                @keydown.space.prevent="navigateToState(state)"
              >
                <title>{{ state.name }} ({{ state.uf }}) — Clique para acessar /{{ state.uf.toLowerCase() }}</title>
              </path>
            </g>
          </svg>

          <!-- Legenda Inferior: estática abaixo do mapa no mobile para não cobrir estados, flutuante no desktop -->
          <div class="mt-4 sm:mt-0 sm:absolute sm:bottom-6 sm:right-6 w-full sm:w-auto bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-brand-navy/10 shadow-md flex flex-row sm:flex-col flex-wrap justify-between sm:justify-start gap-2 sm:gap-1.5 text-[11px] font-semibold text-brand-navy">
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded bg-brand-aqua"></span>
              <span>Núcleo Ativo</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded bg-brand-lime"></span>
              <span>Em Expansão</span>
            </div>
            <div class="flex items-center gap-2">
              <span class="w-3 h-3 rounded bg-gray-200 border border-gray-300"></span>
              <span>Aberto para Mobilização</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  </section>
</template>

<style scoped>
.state-polygon {
  stroke-linejoin: round;
  stroke-linecap: round;
}

.state-polygon:hover {
  filter: brightness(1.05);
}
</style>
