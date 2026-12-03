<script setup>
import TheHeader from '@/components/TheHeader.vue'
import TheFooter from '@/components/TheFooter.vue'
import { useScrollReveal } from '@/composables/useScrollReveal.js'

const milestones = [
  {
    id: '1996',
    year: '1996',
    tag: 'Fundação',
    title: 'Fundação do Nexa no Rio Grande do Sul',
    description:
      'Após participarem do Programa Miniempresa, jovens decidem que a formatura não seria a despedida. Nasce o primeiro Núcleo de Ex-Achievers no RS, liderado pela pioneira Carolina Werle, primeira Gerente Geral na história do Nexa, criando os alicerces do associativismo jovem.',
    image: '/photos/history/historia-nexa-01.webp',
    imageAlt: 'Fundação do Nexa no Rio Grande do Sul em 1996',
    highlight: false
  },
  {
    id: '1997',
    year: '1997',
    tag: 'Governança',
    title: 'A Primeira Rede Formal de Associados',
    description:
      'Consolidação da primeira estrutura estatutária e dos fóruns de discussão quinzenais. A cultura do associativismo juvenil ganha corpo, inaugurando os primeiros programas voluntários de capacitação e mentoria entre gerações de ex-achievers.',
    image: '/photos/history/historia-nexa-02.webp',
    imageAlt: 'Primeira rede formal de associados do Nexa',
    highlight: false
  },
  {
    id: '2000',
    year: '2000',
    tag: 'Expansão',
    title: 'Expansão Nacional: Criação do Nexa RJ',
    description:
      'O modelo ultrapassa as fronteiras do Rio Grande do Sul. Com a fundação do Núcleo do Rio de Janeiro, o Nexa inicia a transição de um polo estadual para uma federação colaborativa nacional de jovens empreendedores inquietos.',
    image: '/photos/history/historia-nexa-03.webp',
    imageAlt: 'Delegação do Nexa Rio de Janeiro',
    highlight: false
  },
  {
    id: '2009',
    year: '2009',
    tag: 'Fórum & Parceria',
    title: 'Findinexa Brasil & Expansão com a Gerdau',
    description:
      'Nasce no Piauí o Findinexa, que se tornaria o maior fórum de empreendedorismo de ex-achievers da América Latina. Em paralelo, a parceria estratégica com o Instituto Gerdau injeta recursos decisivos para fundar núcleos em todas as cinco regiões do país.',
    image: '/photos/history/historia-nexa-04.webp',
    imageAlt: 'Findinexa Brasil e expansão nacional',
    highlight: false
  },
  {
    id: '2011',
    year: '2011',
    tag: 'Cultura & Rituais',
    title: 'O Primeiro PDCN',
    description:
      'É criado o Programa de Desenvolvimento e Capacitação do Nexa (PDCN). Mais que um treinamento técnico, o PDCN consolida a identidade afetiva da rede: nascem os rituais históricos de check-in, check-out, noites temáticas e o intercâmbio de práticas de liderança.',
    image: '/photos/history/historia-nexa-05.webp',
    imageAlt: 'Primeiro Programa de Desenvolvimento e Capacitação do Nexa',
    highlight: false
  },
  {
    id: '2015',
    year: '2015',
    tag: 'Unificação',
    title: 'Nasce o Nexa Brasil & Coordenação Nacional',
    description:
      'Formalização da primeira Coordenação Nacional eleita com 7 ex-achievers representando Norte, Nordeste, Centro-Oeste, Sudeste e Sul. Acontece em São Paulo o primeiro PDCN realizado fora do Rio Grande do Sul, unificando a marca sob as cores institucionais do Brasil.',
    image: '/photos/history/historia-nexa-06.webp',
    imageAlt: 'Nascimento do Nexa Brasil e Coordenação Nacional',
    highlight: false
  },
  {
    id: '2018-19',
    year: '2018-19',
    tag: 'Reconhecimento Global',
    title: 'Propósito Inquieto & JA Alumni Award',
    description:
      'A rede consolida seu manifesto: "Somos jovens inquietos que desenvolvem jovens líderes". O trabalho é coroado internacionalmente com a conquista do JA Alumni Award 2019 de Melhor Rede de Ex-Achievers de todas as Américas, premiado no congresso continental da JA.',
    image: '/photos/history/historia-nexa-07.webp',
    imageAlt: 'Conquista do JA Alumni Award 2019',
    highlight: false
  },
  {
    id: '2020-22',
    year: '2020-22',
    tag: 'Resiliência',
    title: 'Adaptação Digital e o Reencontro em Salvador',
    description:
      'Diante do isolamento global, o Nexa migra 100% das suas ações para o ecossistema virtual, promovendo o maior PDCN online com alcance recorde de 22 estados. A superação foi celebrada no histórico reencontro presencial do PDCN 2022 em Salvador, Bahia.',
    image: '/photos/history/historia-nexa-08.webp',
    imageAlt: 'Reencontro presencial do PDCN 2022 em Salvador',
    highlight: false
  },
  {
    id: '2023',
    year: '2023',
    tag: 'Identidade',
    title: 'Rebranding Global & As Três Asas',
    description:
      'Alinhamento com a identidade visual mundial da rede JA Alumni. O emblemático símbolo em origami de três asas — nas cores Verde Corajoso e Água — passa a integrar a marca, mantendo com orgulho o nome "Nexa" e sua governança autônoma no Brasil.',
    image: '/photos/history/historia-nexa-09.webp',
    imageAlt: 'Rebranding global do Nexa Brasil',
    highlight: false
  },
  {
    id: '2026',
    year: '2026',
    tag: '30 Anos de Legado',
    title: 'O Jubileu de Pérola: O Futuro é Inquieto',
    description:
      'Três décadas ininterruptas formando CEOs, ativistas sociais, formuladores de políticas públicas e fundadores de startups. O Nexa chega aos 30 anos com presença sólida em todas as regiões e projetos de vanguarda em liderança, inovação e sustentabilidade.',
    image: '/photos/history/historia-nexa-10.webp',
    imageAlt: 'Jovens da rede Nexa Brasil reunidos em celebração dos 30 anos',
    highlight: true
  }
]

const { isRevealed, observeElement } = useScrollReveal({
  threshold: 0.15,
  rootMargin: '0px 0px -40px 0px'
})
</script>

<template>
  <div class="flex flex-col min-h-screen bg-brand-white text-brand-navy">
    <TheHeader />

    <main id="main-content" class="flex-1">
      <!-- 1. HERO COMEMORATIVO (30 ANOS) -->
      <section class="bg-[#1E3D4B] text-white py-12 md:py-16 px-6">
        <div class="max-w-5xl mx-auto flex flex-col items-center text-center">
          <div class="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 text-xs font-bold uppercase tracking-wider text-white/90 mb-5">
            <span class="w-2 h-2 rounded-full bg-[#E2DC4A]" />
            <span>1996 — 2026 | De ex-achievers para ex-achievers</span>
          </div>

          <h1 class="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight leading-[1.12] max-w-4xl mb-4">
            Nossa História: <span class="text-[#E2DC4A]">30 Anos</span> de Inquietude e Transformação
          </h1>

          <p class="text-base sm:text-lg text-slate-200 max-w-2xl leading-relaxed">
            Conectando, desenvolvendo e inspirando jovens líderes empreendedores através da maior rede de alumni da Junior Achievement no Brasil.
          </p>
        </div>
      </section>

      <!-- 2. LINHA DO TEMPO CRONOLÓGICA (ZIG-ZAG COMPACTA) -->
      <section id="timeline-flow" class="bg-gray-50/60 py-10 md:py-14 px-4 sm:px-6">
        <div class="max-w-6xl mx-auto relative">
          <!-- Linha vertical central (desktop) / esquerda (mobile) -->
          <div
            class="absolute left-3 md:left-1/2 top-4 bottom-4 w-0.5 md:-translate-x-1/2 bg-gradient-to-b from-brand-aqua via-brand-lime to-brand-navy/30"
            aria-hidden="true"
          />

          <div class="space-y-6 md:space-y-4 relative z-10">
            <article
              v-for="(item, index) in milestones"
              :key="item.id"
              :ref="(el) => observeElement(el, item.id)"
              class="relative flex flex-col md:flex-row items-start md:items-center w-full transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
              :class="[
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse',
                isRevealed(item.id) ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              ]"
            >
              <!-- Card do Marco -->
              <div
                class="w-full md:w-1/2 pl-9 md:pl-0"
                :class="index % 2 === 0 ? 'md:pr-9' : 'md:pl-9'"
              >
                <div
                  class="rounded-2xl p-5 sm:p-6 border transition-[transform,box-shadow] duration-300 hover:-translate-y-0.5 hover:shadow-lg"
                  :class="
                    item.highlight
                      ? 'bg-[#1E3D4B] text-white border-[#1E3D4B] shadow-md'
                      : 'bg-white text-brand-navy border-gray-200/80 shadow-sm'
                  "
                >
                  <div class="flex flex-wrap items-center gap-2 mb-2">
                    <span
                      class="px-2.5 py-0.5 rounded-full text-xs font-black tracking-wide"
                      :class="
                        item.highlight
                          ? 'bg-[#E2DC4A] text-[#1E3D4B]'
                          : 'bg-brand-aqua/15 text-brand-turquoise'
                      "
                    >
                      {{ item.year }}
                    </span>
                    <span
                      class="text-[11px] font-bold uppercase tracking-wider"
                      :class="item.highlight ? 'text-slate-300' : 'text-brand-navy/60'"
                    >
                      {{ item.tag }}
                    </span>
                  </div>

                  <h2
                    class="text-lg sm:text-xl font-black tracking-tight mb-2"
                    :class="item.highlight ? 'text-white' : 'text-brand-navy'"
                  >
                    {{ item.title }}
                  </h2>

                  <p
                    class="text-sm leading-relaxed"
                    :class="item.highlight ? 'text-slate-200' : 'text-brand-navy/80'"
                  >
                    {{ item.description }}
                  </p>

                  <div
                    v-if="item.image"
                    class="mt-4 overflow-hidden rounded-xl border"
                    :class="item.highlight ? 'border-white/15' : 'border-gray-100'"
                  >
                    <img
                      :src="item.image"
                      :alt="item.imageAlt"
                      width="800"
                      height="320"
                      class="w-full h-64 sm:h-80 object-cover transition-transform duration-300 hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>
                </div>
              </div>

              <!-- Nó central na linha do tempo -->
              <div
                class="absolute left-3 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 w-4 h-4 rounded-full border-[3px] border-white shadow-sm"
                :class="item.highlight ? 'bg-[#E2DC4A] w-5 h-5' : 'bg-brand-aqua'"
                aria-hidden="true"
              />

              <!-- Espaçador oposto no desktop -->
              <div class="hidden md:block w-1/2" />
            </article>
          </div>
        </div>
      </section>

      <!-- 3. CALL TO ACTION FINAL -->
      <section class="bg-[#16303B] text-white py-12 md:py-16 px-6">
        <div class="max-w-4xl mx-auto text-center flex flex-col items-center">
          <span class="px-3.5 py-1 rounded-full bg-white/10 text-[#E2DC4A] text-xs font-bold uppercase tracking-wider mb-4">
            Próximo Capítulo (2026+)
          </span>

          <h2 class="text-2xl sm:text-4xl font-black tracking-tight leading-tight mb-4">
            Ater-se ao histórico ou fazer história? <span class="text-[#E2DC4A]">O futuro do Nexa começa agora.</span>
          </h2>

          <p class="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed mb-7">
            Se você já passou por algum programa da Junior Achievement em qualquer estado do Brasil, este ecossistema também é seu. Venha construir a quarta década do associativismo jovem conosco.
          </p>

          <div class="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <router-link
              to="/#projetos"
              class="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-[#E2DC4A] hover:bg-[#d4ce3d] text-[#1E3D4B] font-black text-sm sm:text-base transition-[transform,background-color] duration-200 hover:-translate-y-0.5 shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              Faça Parte da Rede Nexa
            </router-link>
            <router-link
              to="/#mapa-nucleos"
              class="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm sm:text-base transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E2DC4A]"
            >
              Ver Mapa dos Núcleos Estaduais
            </router-link>
          </div>
        </div>
      </section>
    </main>

    <TheFooter />
  </div>
</template>
