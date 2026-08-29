<script setup lang="ts">
import AdSlot from './components/AdSlot.vue'
import AppFooter from './components/AppFooter.vue'
import AppHeader from './components/AppHeader.vue'
import AboutSection from './components/AboutSection.vue'
import BottomNav from './components/BottomNav.vue'
import HeroSection from './components/HeroSection.vue'
import LocationSection from './components/LocationSection.vue'
import ServicesSection from './components/ServicesSection.vue'
import ShopHighlights from './components/ShopHighlights.vue'
import SuccessStories from './components/SuccessStories.vue'
import { buildWhatsAppUrl } from './data/config'
import { useAds } from '~/composables/useAds'

const { ads } = useAds()
const heroCtaHref = buildWhatsAppUrl('Olá, gostaria de saber mais sobre os planos.')
</script>

<template>
  <div class="min-h-screen bg-[var(--bg-dark)] text-white antialiased">
    <AppHeader />

    <main class="pt-20 md:pt-24">
      <HeroSection
        id="inicio"
        :cta-href="heroCtaHref"
        cta-text="Falar no WhatsApp"
      />

      <AdSlot v-if="ads.top" position="top" :ad="ads.top" />

      <ServicesSection />

      <ShopHighlights />

      <AdSlot v-if="ads.middle" position="middle" :ad="ads.middle" />

      <SuccessStories />

      <AboutSection />

      <LocationSection />

      <section class="px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        <div class="mx-auto max-w-5xl rounded-[28px] border border-neon/20 bg-[#161616] p-6 text-center shadow-[0_20px_50px_rgba(179,255,0,0.08)] sm:p-8">
          <p class="text-xs font-bold uppercase tracking-[0.24em] text-neon">Próximo passo</p>
          <h3 class="mt-3 text-2xl font-black uppercase leading-tight text-white sm:text-3xl">
            Vamos montar a rotina ideal para você
          </h3>
          <p class="mx-auto mt-3 max-w-2xl text-sm text-gray-300 sm:text-base">
            Conte suas metas, rotina e preferências para receber uma orientação mais clara sobre serviços, planos e materiais.
          </p>
          <a
            :href="buildWhatsAppUrl('Olá, gostaria de conversar sobre minha rotina e objetivos.')"
            class="mt-6 inline-flex rounded-full bg-neon px-6 py-3 text-sm font-black uppercase text-black transition hover:bg-[#99cc00]"
          >
            Falar com a equipe
          </a>
        </div>
      </section>

      <AdSlot v-if="ads.bottom" position="bottom" :ad="ads.bottom" />
    </main>

    <AppFooter />
    <BottomNav />
  </div>
</template>
