<script setup>
defineProps({
  socialLinks: {
    type: Array,
    default: () => [
      {
        name: 'Instagram Nexa Brasil',
        href: 'https://instagram.com/nexabrasil',
        type: 'instagram'
      },
      {
        name: 'TikTok Nexa Brasil',
        href: 'https://tiktok.com/@nexabrasil',
        type: 'tiktok'
      },
      {
        name: 'LinkedIn Nexa Brasil',
        href: 'https://linkedin.com/company/nexabrasil',
        type: 'linkedin'
      },
      {
        name: 'WhatsApp Nexa Brasil',
        href: 'https://whatsapp.com',
        type: 'whatsapp'
      }
    ]
  }
})
</script>

<template>
  <!-- ========================================== -->
  <!-- FOOTER / REDES SOCIAIS & MARCA             -->
  <!-- ========================================== -->
  <footer class="bg-brand-white pt-12 pb-[max(3rem,env(safe-area-inset-bottom))] px-6 border-t border-gray-100">
    <div class="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
      <!-- Logo Oficial e Créditos Institucionais -->
      <div class="flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
        <img
          src="/logos/logo-nexa-horizontal.png"
          alt="Nexa Brasil"
          width="174"
          height="48"
          loading="lazy"
          class="h-11 sm:h-12 w-auto object-contain opacity-90"
        />
        <div class="hidden sm:block w-px h-8 bg-gray-200"></div>
        <div class="flex flex-col text-xs text-brand-navy/70 leading-tight">
          <span class="font-bold text-brand-navy">Junior Achievement Alumni Brasil (Nexa Brasil)</span>
          <span>Desenvolvimento, Conexão e Inspiração de Jovens Líderes</span>
        </div>
      </div>

      <!-- Ícones Redes Sociais -->
      <nav aria-label="Redes Sociais do Nexa" class="flex items-center gap-4 sm:gap-5 flex-wrap justify-center">
        <!-- Instagram -->
        <a
          aria-label="Instagram Nexa Brasil"
          class="inline-flex items-center justify-center transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua rounded-xl"
          href="https://www.instagram.com/nexabr"
          rel="noopener noreferrer"
          target="_blank"
        >
          <img
            alt="Instagram"
            width="48"
            height="48"
            loading="lazy"
            class="w-12 h-12 object-contain"
            src="/icons/142. Instagram.png"
          />
        </a>

        <!-- TikTok -->
        <a
          aria-label="TikTok Nexa Brasil"
          class="inline-flex items-center justify-center transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua rounded-xl"
          href="https://www.tiktok.com/@nexabr"
          rel="noopener noreferrer"
          target="_blank"
        >
          <img
            alt="TikTok"
            width="48"
            height="48"
            loading="lazy"
            class="w-12 h-12 object-contain"
            src="/icons/147. TikTok.png"
          />
        </a>

        <!-- LinkedIn -->
        <a
          aria-label="LinkedIn Nexa Brasil"
          class="inline-flex items-center justify-center transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua rounded-xl"
          href="https://www.linkedin.com/company/nexabr/"
          rel="noopener noreferrer"
          target="_blank"
        >
          <img
            alt="LinkedIn"
            width="48"
            height="48"
            loading="lazy"
            class="w-12 h-12 object-contain"
            src="/icons/143. LinkedIn.png"
          />
        </a>

        <!-- WhatsApp -->
        <a
          aria-label="WhatsApp Nexa Brasil"
          class="inline-flex items-center justify-center transition-transform duration-200 hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-aqua rounded-xl"
          href="https://whatsapp.com"
          rel="noopener noreferrer"
          target="_blank"
        >
          <img
            alt="WhatsApp"
            width="48"
            height="48"
            loading="lazy"
            class="w-12 h-12 object-contain"
            src="/icons/149. Whatsapp.png"
          />
        </a>
      </nav>
    </div>
  </footer>
</template>
