<script setup lang="ts">
interface HeroProps {
  title?: string
  subtitle?: string
  ctaText?: string
  ctaHref?: string
  backgroundImage?: string
}

withDefaults(defineProps<HeroProps>(), {
  title: 'TRANSFORME SEU <br/> CORPO E SUA MENTE <br/> COM INTELIGÊNCIA',
  subtitle: 'Treinamento personalizado e produtos de alta performance para alcançar seus objetivos.',
  ctaText: 'COMEÇAR AGORA',
  ctaHref: '#',
  backgroundImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCI1jx_Glq3Bdr9rQm_D70mu5hluwUho9fInGb0vhf1k4iV9TpLmP2I5I7PizWn4bK750-Tmmd7HUGZtmXcTAQtpxJ7r9AYLloNXHwE-1XSqjUgCEhAsYIfQLes7DTsidiQGM_S2yjKGDfXnKvNIQ0-dIRYWPiCmODiJMiLHfLBFapwodCu4Xqb4_mkNu3AUz2a0abtN3r5MB-c_2BT2YRpyOVML0lN6nkfAo2rvdRRT2Mcbs51zhYM'
})
</script>

<template>
  <!-- BEGIN: Hero Section -->
  <section class="relative h-[819px] min-h-[600px] flex items-center bg-gray-900 overflow-hidden">
    <!-- Background Image -->
    <img
      :src="backgroundImage"
      alt="Fundo Principal"
      class="absolute inset-0 w-full h-full object-cover opacity-50 mix-blend-overlay"
    />
    <div class="container mx-auto px-6 relative z-10 w-full md:w-1/2">
      <h1 class="text-5xl md:text-6xl font-extrabold leading-tight mb-6" v-html="title"></h1>
      <p class="text-lg text-gray-300 mb-8 max-w-lg">
        {{ subtitle }}
      </p>
      <a
        :href="ctaHref"
        class="inline-block bg-neon text-black px-8 py-3 rounded-full font-bold text-lg uppercase hover:bg-[#99cc00] transition shadow-[0_0_15px_rgba(179,255,0,0.4)]"
      >
        {{ ctaText }}
      </a>
    </div>
  </section>
  <!-- END: Hero Section -->
</template>
