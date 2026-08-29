<script setup lang="ts">
interface HeroProps {
  title?: string
  subtitle?: string
  ctaText?: string
  ctaHref?: string
  backgroundImage?: string
}

withDefaults(defineProps<HeroProps>(), {
  title: 'Transforme seu corpo e sua mente com inteligência',
  subtitle: 'Treinamento personalizado e produtos de alta performance para alcançar seus objetivos.',
  ctaText: 'Falar no WhatsApp',
  ctaHref: '#contact',
  backgroundImage: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1400&q=80'
})
</script>

<template>
  <section class="relative overflow-hidden bg-[#101010]">
    <img
      :src="backgroundImage"
      alt="Pessoa em treinamento"
      class="absolute inset-0 h-full w-full object-cover opacity-40"
    />
    <div class="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/40" />

    <div class="relative z-10 mx-auto flex min-h-[460px] max-w-7xl items-end px-4 pb-12 pt-20 sm:px-6 lg:px-8">
      <div class="max-w-xl">
        <p class="mb-4 text-[10px] font-bold uppercase tracking-[0.32em] text-neon">Performance & rotina</p>
        <h1 class="text-4xl font-black uppercase leading-[0.95] tracking-[-0.04em] text-white sm:text-5xl lg:text-6xl">
          <span class="block">{{ title.split(' ').slice(0, 5).join(' ') }}</span>
          <span class="mt-1 block text-neon">{{ title.split(' ').slice(5).join(' ') }}</span>
        </h1>
        <p class="mt-5 max-w-md text-sm text-gray-200 sm:text-base">
          {{ subtitle }}
        </p>
        <div class="mt-7 flex flex-wrap gap-3">
          <a
            :href="ctaHref"
            class="inline-flex rounded-full bg-neon px-5 py-3 text-xs font-black uppercase tracking-[0.16em] text-black transition hover:bg-[#99cc00]"
          >
            {{ ctaText }}
          </a>
          <a
            href="#servicos"
            class="inline-flex rounded-full border border-white/20 bg-white/5 px-5 py-3 text-xs font-black uppercase tracking-[0.16em] text-white transition hover:border-neon hover:text-neon"
          >
            Conhecer serviços
          </a>
        </div>
      </div>
    </div>
  </section>
</template>
