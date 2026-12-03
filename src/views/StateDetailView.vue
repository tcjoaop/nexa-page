<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { BRAZIL_STATES } from '@/statesData.js'
import { STATES_CONFIG, DEFAULT_STATE_CONFIG } from '@/statesBioConfig.js'

const route = useRoute()
const ufParam = computed(() => (route.params.uf || '').toString().toUpperCase())

// Dados geográficos e de status do estado
const stateInfo = computed(() => {
  return BRAZIL_STATES.find(s => s.uf === ufParam.value) || {
    uf: ufParam.value,
    name: ufParam.value,
    region: 'Brasil',
    status: 'INATIVO',
    members: 0
  }
})

// Configuração de bio e links (faz merge dos dados específicos com os padrões)
const stateConfig = computed(() => {
  const uf = ufParam.value
  const ufLower = uf.toLowerCase()
  const custom = STATES_CONFIG[uf] || {}
  const stateInstagram = uf === 'MG' ? 'https://instagram.com/nexaminas' : `https://instagram.com/nexa${ufLower}`
  const stateEmail = `${ufLower}@nexa.org.br`

  return {
    ...DEFAULT_STATE_CONFIG,
    ...custom,
    instagram: stateInstagram,
    email: stateEmail,
    tagline: custom.tagline || `Núcleo de Jovens Empreendedores de ${stateInfo.value.name}`,
    links: custom.links && custom.links.length > 0 ? custom.links : DEFAULT_STATE_CONFIG.links
  }
})

function statusLabel(status) {
  if (status === 'ATIVO') return 'Núcleo Ativo'
  if (status === 'EXPANSAO') return 'Em Expansão'
  return 'Em Mobilização'
}
</script>

<template>
  <div class="min-h-screen bg-brand-white text-brand-navy antialiased flex flex-col items-center justify-between selection:bg-brand-lime selection:text-brand-navy">
    
    <!-- Barra Superior Sutil com Atalho para Home Nacional -->
    <header class="w-full max-w-md mx-auto pt-[max(1.5rem,env(safe-area-inset-top))] px-4 flex items-center justify-between">
      <router-link
        to="/"
        class="inline-flex items-center gap-1.5 text-xs font-bold text-brand-navy/60 hover:text-brand-aqua transition-colors py-2 px-3 rounded-full bg-gray-100/70 hover:bg-gray-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua"
        title="Voltar para o Portal Nacional"
      >
        <span aria-hidden="true">&larr;</span>
        <span>Portal Nexa Brasil</span>
      </router-link>

      <span
        class="text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border shadow-2xs"
        :class="{
          'bg-brand-aqua/10 border-brand-aqua/30 text-brand-aqua': stateInfo.status === 'ATIVO',
          'bg-brand-lime/20 border-brand-lime/50 text-brand-navy': stateInfo.status === 'EXPANSAO',
          'bg-gray-100 border-gray-200 text-brand-navy/50': stateInfo.status === 'INATIVO'
        }"
      >
        {{ statusLabel(stateInfo.status) }}
      </span>
    </header>

    <!-- Conteúdo Central: Perfil / Bio do Estado -->
    <main id="main-content" class="w-full max-w-md mx-auto px-4 py-8 flex flex-col items-center">
      
      <!-- Avatar / Logo do Estado -->
      <div class="relative mb-5 flex flex-col items-center">
        <!-- Moldura circular com gradiente oficial da marca -->
        <div class="w-24 h-24 rounded-full p-1 bg-gradient-to-tr from-brand-aqua to-brand-lime shadow-lg flex items-center justify-center">
          <div class="w-full h-full rounded-full bg-brand-white flex flex-col items-center justify-center overflow-hidden">
            <span class="text-xs font-black tracking-widest uppercase text-brand-aqua">nexa</span>
            <span class="text-xl font-black text-brand-navy leading-none">{{ stateInfo.uf }}</span>
          </div>
        </div>
      </div>

      <!-- Título & Tagline Oficial do Estado -->
      <div class="text-center mb-6 max-w-xs">
        <h1 class="text-2xl font-black text-brand-navy tracking-tight leading-tight">
          Nexa {{ stateInfo.name }}
        </h1>
        <p class="text-sm font-medium text-brand-navy/75 mt-2 leading-snug">
          {{ stateConfig.bioText }}
        </p>
      </div>

      <!-- Redes Sociais Rápidas do Estado (Instagram, WhatsApp, LinkedIn, Email) -->
      <div class="flex items-center gap-4 mb-8">
        <!-- Instagram -->
        <a
          v-if="stateConfig.instagram"
          :href="stateConfig.instagram"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua rounded-xl"
          title="Instagram"
          aria-label="Instagram"
        >
          <img alt="Instagram" width="44" height="44" class="w-11 h-11 object-contain" src="/icons/142. Instagram.png" />
        </a>

        <!-- WhatsApp -->
        <a
          v-if="stateConfig.whatsapp"
          :href="stateConfig.whatsapp"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua rounded-xl"
          title="WhatsApp"
          aria-label="WhatsApp"
        >
          <img alt="WhatsApp" width="44" height="44" class="w-11 h-11 object-contain" src="/icons/149. Whatsapp.png" />
        </a>

        <!-- LinkedIn -->
        <a
          v-if="stateConfig.linkedin"
          :href="stateConfig.linkedin"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center justify-center transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua rounded-xl"
          title="LinkedIn"
          aria-label="LinkedIn"
        >
          <img alt="LinkedIn" width="44" height="44" class="w-11 h-11 object-contain" src="/icons/143. LinkedIn.png" />
        </a>

        <!-- E-mail -->
        <a
          v-if="stateConfig.email"
          :href="`mailto:${stateConfig.email}`"
          class="inline-flex items-center justify-center transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua rounded-xl"
          title="E-mail"
          aria-label="E-mail"
        >
          <img alt="E-mail" width="44" height="44" class="w-11 h-11 object-contain" src="/icons/47. E-mail.png" />
        </a>
      </div>

      <!-- LISTA DE BOTÕES / LINKS DO LINKTREE -->
      <div class="w-full flex flex-col gap-3.5">
        <a
          v-for="(link, index) in stateConfig.links"
          :key="index"
          :href="link.url"
          :target="link.url.startsWith('http') ? '_blank' : '_self'"
          rel="noopener noreferrer"
          class="group relative w-full p-4 rounded-2xl border transition-[transform,box-shadow,background-color,border-color] duration-200 flex items-center justify-between shadow-xs hover:shadow-md transform hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua"
          :class="[
            link.featured
              ? 'bg-gradient-to-r from-brand-aqua to-brand-turquoise text-white border-transparent'
              : 'bg-white hover:bg-gray-50/80 text-brand-navy border-brand-navy/10 hover:border-brand-aqua/40'
          ]"
        >
          <div class="flex items-center gap-3.5 min-w-0 pr-2">
            <!-- Ícone do Link -->
            <div
              aria-hidden="true"
              class="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
              :class="link.featured ? 'bg-white/95 shadow-2xs p-1' : ''"
            >
              <!-- Ícone Estrela / Destaque -->
              <img
                v-if="link.icon === 'star'"
                alt=""
                width="40"
                height="40"
                class="w-10 h-10 object-contain"
                src="/icons/34. Confiança - Estrela.png"
              />
              <!-- Ícone WhatsApp -->
              <img
                v-else-if="link.icon === 'whatsapp'"
                alt=""
                width="40"
                height="40"
                class="w-10 h-10 object-contain"
                src="/icons/149. Whatsapp.png"
              />
              <!-- Ícone Documento / Ebook -->
              <img
                v-else-if="link.icon === 'doc'"
                alt=""
                width="40"
                height="40"
                class="w-10 h-10 object-contain"
                src="/icons/45. Documento.png"
              />
              <!-- Ícone Evento -->
              <img
                v-else-if="link.icon === 'event'"
                alt=""
                width="40"
                height="40"
                class="w-10 h-10 object-contain"
                src="/icons/89. Objetivo - Reunião - Conquista.png"
              />
              <!-- Ícone Genérico / Link -->
              <img
                v-else
                alt=""
                width="40"
                height="40"
                class="w-10 h-10 object-contain"
                src="/icons/33. Conexão Remota.png"
              />
            </div>

            <!-- Título & Subtítulo -->
            <div class="flex flex-col text-left">
              <span class="text-sm font-bold tracking-tight leading-snug">
                {{ link.title }}
              </span>
              <span
                v-if="link.subtitle"
                class="text-xs leading-tight mt-0.5"
                :class="link.featured ? 'text-white/80' : 'text-brand-navy/60'"
              >
                {{ link.subtitle }}
              </span>
            </div>
          </div>

          <!-- Badge ou Seta -->
          <div class="shrink-0 flex items-center gap-1.5 pl-2">
            <span
              v-if="link.badge"
              class="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full"
              :class="link.featured ? 'bg-brand-lime text-brand-navy' : 'bg-brand-aqua/10 text-brand-aqua'"
            >
              {{ link.badge }}
            </span>
            <svg
              class="w-4 h-4 transition-transform group-hover:translate-x-0.5"
              :class="link.featured ? 'text-white' : 'text-brand-navy/40 group-hover:text-brand-aqua'"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </a>
      </div>

    </main>

    <!-- Rodapé Minimalista do Linktree -->
    <footer class="w-full max-w-md mx-auto pt-8 pb-[max(2rem,env(safe-area-inset-bottom))] px-4 flex flex-col items-center justify-center gap-2 text-center border-t border-gray-100">
      <router-link to="/" class="flex items-center gap-2 hover:opacity-90 transition-opacity focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua rounded-lg">
        <img
          src="/logos/logo-nexa-horizontal.png"
          alt="Nexa Brasil"
          width="88"
          height="24"
          loading="lazy"
          class="h-6 w-auto object-contain opacity-80"
        />
      </router-link>
      <p class="text-[11px] text-brand-navy/60">
        Junior Achievement Alumni Brasil • Rede Nacional
      </p>
    </footer>

  </div>
</template>
