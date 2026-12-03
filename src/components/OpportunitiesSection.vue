<script setup>
defineProps({
  title: {
    type: String,
    default: 'Nossos Projetos & Oportunidades'
  },
  items: {
    type: Array,
    default: () => [
      {
        id: 'prosel-unificado-2027',
        href: 'https://docs.google.com/forms/d/e/1FAIpQLSfS4m-VTE3TwZ-fwbUGDFT5B5CFf2quTTrMZ2l-z3Knz7kzvg/viewform?usp=sharing&ouid=106732775996331004209',
        labelHtml: 'Processo Seletivo Unificado <strong class="font-extrabold text-white">2027</strong> (até 06/12)',
        isBoldTitle: false
      },
      {
        id: 'edital-prosel-2027',
        href: 'https://docs.google.com/document/d/1vqM5rBJPvIaAmfoOJ91AQq_QM8WGD8XAvg2YeKyYfGE/edit?usp=drivesdk',
        labelHtml: 'Edital <strong class="font-extrabold text-white">Processo Seletivo 2027</strong>',
        isBoldTitle: false
      },
      {
        id: 'atualizacao-associado',
        href: 'https://forms.gle/Cos2GgfTFpMguyQz8',
        labelHtml: 'Atualização do <strong class="font-extrabold text-white">associado 2027</strong>',
        isBoldTitle: false
      },
      {
        id: 'grupo-whatsapp',
        href: 'https://chat.whatsapp.com/B8eEjt1Tl5WFJqUzuxr4sP',
        labelHtml: 'Grupo Oficial no <strong class="font-extrabold text-white">WhatsApp</strong>',
        isBoldTitle: false
      },
      {
        id: 'canal-oportunidades',
        href: 'https://whatsapp.com/channel/0029VaMA6pa0gcfE4wF60Z22',
        labelHtml: 'Canal de Oportunidades <strong class="font-extrabold text-white">Nexa Brasil</strong>',
        isBoldTitle: false
      },
      {
        id: 'inspira-ja',
        href: '#inspira-ja',
        labelHtml: 'Faça o <strong class="font-extrabold text-white">Inspira JA</strong>',
        isBoldTitle: false
      }
    ]
  }
})
</script>

<template>
  <!-- ========================================== -->
  <!-- 5. SEÇÃO "NOSSOS PROJETOS / OPORTUNIDADES"  -->
  <!-- ========================================== -->
  <section id="projetos" class="bg-brand-lime py-16 md:py-24 px-6 text-brand-navy scroll-mt-20">
    <div class="max-w-3xl mx-auto text-center">
      <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-navy/10 text-brand-navy text-xs font-bold uppercase tracking-wider mb-4">
        <span>Iniciativas & Ações</span>
      </div>

      <!-- Título Centralizado -->
      <h2 class="text-3xl sm:text-4xl md:text-5xl font-black text-brand-navy mb-10 md:mb-12 tracking-tight">
        Nossos Projetos & <br class="sm:hidden" /><span class="text-brand-navy">Oportunidades</span>
      </h2>

      <!-- Lista de Botões Pill Estilizados -->
      <div class="flex flex-col gap-4 sm:gap-5 items-stretch max-w-xl mx-auto">
        <a
          v-for="item in items"
          :key="item.id"
          class="block w-full py-4 sm:py-5 px-6 sm:px-8 rounded-full bg-brand-aqua hover:bg-brand-turquoise text-white text-base sm:text-lg tracking-wide transition-[transform,background-color,box-shadow] duration-300 transform hover:-translate-y-0.5 hover:shadow-lg shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-navy focus-visible:ring-offset-2 focus-visible:ring-offset-brand-lime"
          :href="item.href"
          :target="item.href.startsWith('http') ? '_blank' : undefined"
          :rel="item.href.startsWith('http') ? 'noopener noreferrer' : undefined"
        >
        >
          <span v-html="item.labelHtml"></span>
        </a>
      </div>
    </div>
  </section>
</template>
