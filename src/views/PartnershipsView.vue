<script setup>
import { ref } from 'vue'
import TheHeader from '@/components/TheHeader.vue'
import TheFooter from '@/components/TheFooter.vue'

const copied = ref(false)
const email = 'presidencia@nexa.org.br'

async function copyEmail() {
  try {
    await navigator.clipboard.writeText(email)
    copied.value = true
    setTimeout(() => {
      copied.value = false
    }, 2500)
  } catch {
    window.location.href = `mailto:${email}`
  }
}
</script>

<template>
  <div class="flex flex-col min-h-screen bg-brand-white text-brand-navy antialiased">
    <TheHeader />

    <main id="main-content" class="flex-1">
      <!-- HERO: 1ª dobra com fato concreto, CTA principal e fotografia real -->
      <section class="relative bg-brand-navy text-white overflow-hidden">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 lg:py-28">
          <div class="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div class="lg:col-span-7">
              <p class="text-xs font-bold uppercase tracking-widest text-brand-lime mb-4">
                Alianças Estratégicas · Rede Oficial Alumni JA Brasil
              </p>

              <h1 class="text-3xl sm:text-5xl lg:text-[3.25rem] font-black tracking-tight leading-[1.08] mb-6">
                Invista na próxima geração de líderes do Brasil
              </h1>

              <p class="text-base sm:text-lg text-white/85 max-w-2xl leading-relaxed mb-8">
                Conecte sua organização a uma rede presente nas 5 regiões do país, formada por jovens ex-alunos da Junior Achievement que atuam com empreendedorismo, liderança e impacto social.
              </p>

              <div class="flex flex-wrap items-center gap-4">
                <a
                  href="#contato-parceria"
                  class="inline-flex items-center justify-center px-7 py-4 rounded-xl bg-brand-lime text-brand-navy font-extrabold text-sm shadow-sm hover:brightness-105 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-lime focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy"
                >
                  Propor uma parceria &rarr;
                </a>
                <a
                  href="#formatos"
                  class="inline-flex items-center justify-center px-6 py-4 rounded-xl border border-white/25 text-white font-bold text-sm hover:bg-white/10 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  Ver formatos
                </a>
              </div>
            </div>

            <div class="lg:col-span-5">
              <div class="group relative rounded-2xl overflow-hidden aspect-[4/3] bg-brand-turquoise/20 shadow-2xl">
                <img
                  src="/photos/landing/group.webp"
                  alt="Jovens líderes da rede Nexa Brasil reunidos"
                  class="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500 ease-out"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- PILARES DE IMPACTO -->
      <section class="py-16 md:py-24 bg-gray-50/70 border-b border-gray-100">
        <div class="max-w-7xl mx-auto px-4 sm:px-6">
          <div class="max-w-2xl mb-12">
            <h2 class="text-2xl sm:text-3xl md:text-4xl font-black text-brand-navy tracking-tight mb-3">
              Por que ser parceiro do Nexa
            </h2>
            <p class="text-sm sm:text-base text-brand-navy/75 font-medium">
              Geramos impacto mensurável em educação empreendedora, empregabilidade jovem e responsabilidade social.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
            <article class="bg-white p-8 rounded-2xl border border-gray-200/70 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
              <span class="inline-block text-xs font-extrabold uppercase tracking-wider text-brand-aqua mb-4">
                Talentos
              </span>
              <h3 class="text-xl font-black text-brand-navy mb-3">
                Acesso a jovens lideranças
              </h3>
              <p class="text-sm text-brand-navy/75 leading-relaxed">
                Conexão direta com ex-alunos da Junior Achievement com perfil empreendedor, comunicativo e experiência prática em projetos.
              </p>
            </article>

            <article class="bg-white p-8 rounded-2xl border border-gray-200/70 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
              <span class="inline-block text-xs font-extrabold uppercase tracking-wider text-brand-aqua mb-4">
                Alcance
              </span>
              <h3 class="text-xl font-black text-brand-navy mb-3">
                Capilaridade nacional
              </h3>
              <p class="text-sm text-brand-navy/75 leading-relaxed">
                Presença consolidada em estados das 5 regiões do Brasil, viabilizando ações presenciais locais e programas virtuais em escala.
              </p>
            </article>

            <article class="bg-white p-8 rounded-2xl border border-gray-200/70 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200">
              <span class="inline-block text-xs font-extrabold uppercase tracking-wider text-brand-aqua mb-4">
                Credibilidade
              </span>
              <h3 class="text-xl font-black text-brand-navy mb-3">
                Selo Junior Achievement
              </h3>
              <p class="text-sm text-brand-navy/75 leading-relaxed">
                O Nexa é o núcleo oficial de alumni da Junior Achievement Brasil, uma das maiores organizações de educação prática do mundo.
              </p>
            </article>
          </div>
        </div>
      </section>

      <!-- FORMATOS DE COLABORAÇÃO -->
      <section id="formatos" class="py-16 md:py-24 bg-brand-white">
        <div class="max-w-7xl mx-auto px-4 sm:px-6">
          <div class="max-w-2xl mb-12">
            <h2 class="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight mb-3">
              Formatos de Colaboração
            </h2>
            <p class="text-base text-brand-navy/75 font-medium">
              Estruturamos parcerias sob medida para as metas institucionais e de impacto social da sua organização.
            </p>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
            <!-- Card 1: Apoio Financeiro -->
            <div class="p-8 sm:p-10 rounded-3xl bg-brand-navy text-white flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-200">
              <div>
                <span class="text-xs font-bold text-brand-lime uppercase tracking-wider">
                  Mantenedor &amp; Impacto
                </span>
                <h3 class="text-2xl sm:text-3xl font-black text-white mt-2 mb-4">
                  Apoio Financeiro
                </h3>
                <p class="text-sm sm:text-base text-white/80 leading-relaxed mb-8">
                  Torne-se um mantenedor e ajude a rede Nexa Brasil a se manter ativa, fortalecer suas iniciativas e continuar transformando jovens lideranças em todo o país.
                </p>
              </div>
              <ul class="text-sm text-white/90 space-y-3 border-t border-white/15 pt-6">
                <li class="flex items-center gap-2.5">
                  <span class="text-brand-lime font-bold">✓</span>
                  <span>Manutenção das operações e projetos da rede</span>
                </li>
                <li class="flex items-center gap-2.5">
                  <span class="text-brand-lime font-bold">✓</span>
                  <span>Continuidade e expansão do impacto jovem</span>
                </li>
                <li class="flex items-center gap-2.5">
                  <span class="text-brand-lime font-bold">✓</span>
                  <span>Associação institucional da sua marca ao Nexa</span>
                </li>
              </ul>
            </div>

            <!-- Card 2: Capacitação & Bolsas -->
            <div class="p-8 sm:p-10 rounded-3xl bg-gradient-to-br from-brand-aqua to-brand-turquoise text-white flex flex-col justify-between hover:-translate-y-0.5 transition-transform duration-200">
              <div>
                <span class="text-xs font-bold text-brand-navy uppercase tracking-wider">
                  Capacitação &amp; Bolsas
                </span>
                <h3 class="text-2xl sm:text-3xl font-black text-white mt-2 mb-4">
                  Programas &amp; Eventos
                </h3>
                <p class="text-sm sm:text-base text-white/90 leading-relaxed mb-8">
                  Patrocine oficinas, formações e eventos imersivos de liderança jovem como o Encontro Nacional (PDCN) e os encontros regionais.
                </p>
              </div>
              <ul class="text-sm text-white/95 space-y-3 border-t border-white/20 pt-6">
                <li class="flex items-center gap-2.5">
                  <span class="text-brand-navy font-bold">✓</span>
                  <span>Fortalecimento dos pilares ESG da sua empresa</span>
                </li>
                <li class="flex items-center gap-2.5">
                  <span class="text-brand-navy font-bold">✓</span>
                  <span>Participação direta em palestras e bancas</span>
                </li>
                <li class="flex items-center gap-2.5">
                  <span class="text-brand-navy font-bold">✓</span>
                  <span>Impacto social comprovado com métricas claras</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <!-- CONTATO DIRETO COM A PRESIDÊNCIA -->
      <section class="py-16 md:py-24 bg-gray-50 border-t border-gray-100" id="contato-parceria">
        <div class="max-w-7xl mx-auto px-4 sm:px-6">
          <div class="bg-white rounded-3xl border border-gray-200/80 shadow-sm overflow-hidden grid grid-cols-1 lg:grid-cols-12">
            <div class="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-center">
              <span class="text-xs font-bold text-brand-aqua uppercase tracking-wider mb-3">
                Contato Institucional
              </span>
              <h2 class="text-3xl sm:text-4xl font-black text-brand-navy tracking-tight mb-4">
                Vamos construir essa parceria?
              </h2>
              <p class="text-sm sm:text-base text-brand-navy/75 max-w-xl leading-relaxed mb-8">
                Envie sua proposta ou interesse diretamente para o e-mail da nossa presidência. Conte o perfil da sua organização e como gostaria de apoiar a rede.
              </p>

              <div class="flex flex-wrap items-center gap-3">
                <a
                  href="mailto:presidencia@nexa.org.br?subject=Proposta%20de%20Parceria%20-%20Nexa%20Brasil"
                  class="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-brand-navy text-white font-bold text-sm shadow-sm hover:bg-brand-aqua hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua focus-visible:ring-offset-2"
                >
                  Enviar e-mail para presidencia@nexa.org.br &rarr;
                </a>

                <button
                  type="button"
                  @click="copyEmail"
                  class="inline-flex items-center justify-center px-5 py-4 rounded-xl border border-gray-200 bg-white text-brand-navy font-bold text-sm hover:bg-gray-50 active:translate-y-0 transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua"
                >
                  {{ copied ? 'E-mail copiado ✓' : 'Copiar e-mail' }}
                </button>
              </div>
            </div>

            <div class="lg:col-span-5 relative min-h-[260px] lg:min-h-full bg-brand-navy/5">
              <img
                src="/photos/landing/delegacao_rj.webp"
                alt="Delegação de jovens do Nexa Brasil"
                loading="lazy"
                class="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </main>

    <TheFooter />
  </div>
</template>
