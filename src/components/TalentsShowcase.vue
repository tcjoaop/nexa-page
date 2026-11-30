<script setup>
import { ref } from 'vue'
import { useScrollReveal } from '@/composables/useScrollReveal.js'

/**
 * Talentos da Rede — histórias em destaque de associados do Nexa Brasil.
 * Substitua pelos nomes, histórias e PNGs com fundo transparente em `public/team/`.
 */
const talents = ref([
  {
    id: 'talento-1',
    name: 'Mariana Almeida',
    stateBadge: 'Nexa MG',
    category: 'Empreendedorismo',
    headline: 'De participante do Miniempresa a fundadora de startup de educação financeira.',
    story:
      'Iniciou sua jornada na Junior Achievement aos 16 anos e encontrou no Nexa MG o ambiente ideal para testar ideias e construir conexões. Hoje lidera uma edtech que já impactou mais de 4 mil estudantes da rede pública em Minas Gerais.',
    quote: 'O Nexa me deu coragem para transformar um projeto de fim de semana em negócio real.',
    imageUrl: '/team/talento-1.png',
    socialUrl: ''
  },
  {
    id: 'talento-2',
    name: 'Lucas Ferreira',
    stateBadge: 'Nexa RJ',
    category: 'Impacto Social',
    headline: 'Coordenou a maior ação de voluntariado jovem do estado com 300+ participantes.',
    story:
      'Associado desde 2023, Lucas mobilizou ex-alunos da JA no Rio de Janeiro para levar oficinas de preparação profissional a comunidades da região metropolitana. Seu projeto virou referência nacional de engajamento dentro da rede.',
    quote: 'Quando a gente conecta jovens inconformados, o impacto multiplica rápido.',
    imageUrl: '/team/talento-2.png',
    socialUrl: ''
  },
  {
    id: 'talento-3',
    name: 'Camila Rodrigues',
    stateBadge: 'Nexa RS',
    category: 'Tecnologia & Inovação',
    headline: 'Selecionada para programa internacional de liderança jovem após mentoria na rede.',
    story:
      'Participou das mentorias de carreira do Nexa Brasil e desenvolveu uma solução digital para conectar pequenos produtores locais a mercados regionais. Atualmente atua como engenheira de produto e mentora novos associados.',
    quote: 'As conexões que fiz na rede abriram portas que eu nem sabia que existiam.',
    imageUrl: '/team/talento-3.png',
    socialUrl: ''
  },
  {
    id: 'talento-4',
    name: 'Rafael Nascimento',
    stateBadge: 'Nexa PI',
    category: 'Liderança Comunitária',
    headline: 'Ajudou a estruturar o núcleo estadual e formou uma nova geração de líderes locais.',
    story:
      'Com foco em inclusão e desenvolvimento regional, Rafael liderou rodadas de capacitação presencial e online no Piauí, aproximando estudantes do interior das oportunidades nacionais do Nexa e da JA.',
    quote: 'Fazer parte do Nexa é retribuir o que a JA despertou em cada um de nós.',
    imageUrl: '/team/talento-4.png',
    socialUrl: ''
  }
])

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
    class="w-full bg-[#16303B] text-white py-20 md:py-28 px-6 border-t border-white/10 overflow-hidden"
  >
    <div class="max-w-6xl mx-auto">
      <!-- Cabeçalho da Seção -->
      <header class="text-center mb-16 md:mb-24">
        <p class="text-xs font-bold uppercase tracking-[0.25em] text-[#E2DC4A] mb-3">
          Histórias que Inspiram
        </p>
        <h2 class="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-[0.08em] sm:tracking-[0.16em] text-white text-balance">
          TALENTOS DA REDE
        </h2>
      </header>

      <!-- Lista Alternada (Zig-Zag) -->
      <div class="space-y-20 md:space-y-28">
        <article
          v-for="(talent, index) in talents"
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
                      ? '-translate-y-3 scale-105 opacity-100'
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
    </div>
  </section>
</template>
