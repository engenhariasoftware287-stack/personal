<script setup lang="ts">
import { buildWhatsAppUrl } from '~/data/config'
</script>

<template>
  <section id="about" class="bg-[#0f0f0f] px-4 py-12 sm:px-6 lg:px-8">
    <div class="mx-auto grid max-w-6xl gap-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.26em] text-neon">Sobre</p>
        <h2 class="mt-3 text-2xl font-black uppercase tracking-[-0.04em] text-white sm:text-3xl">
          A prática certa começa com clareza
        </h2>
        <p class="mt-4 text-sm leading-7 text-gray-300 sm:text-base">
          O foco está em construir uma rotina realista, com treinamento e materiais que apoiem a sua evolução sem excesso e sem improviso.
        </p>
        <p class="mt-4 text-sm leading-7 text-gray-300 sm:text-base">
          Cada passo é pensado para manter o equilíbrio entre performance, saúde e consistência no dia a dia.
        </p>
        <a
          :href="buildWhatsAppUrl('Olá, gostaria de conhecer mais sobre o acompanhamento e os planos.')"
          class="mt-6 inline-flex rounded-full bg-neon px-5 py-3 text-xs font-black uppercase tracking-[0.16em] text-black transition hover:bg-[#99cc00]"
        >
          Falar no WhatsApp
        </a>
      </div>

      <div class="overflow-hidden rounded-[28px] border border-white/10 bg-[#171717] p-2 shadow-[0_20px_40px_rgba(0,0,0,0.2)]">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80"
          alt="Treinamento com foco em performance"
          class="h-[320px] w-full rounded-[22px] object-cover sm:h-[420px]"
        />
      </div>
    </div>
  </section>
</template>
