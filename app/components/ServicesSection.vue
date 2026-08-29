<script setup lang="ts">
import { buildWhatsAppUrl } from '~/data/config'
import { services } from '~/data/services'

function formatServicePrice(price: number | null) {
  return price === null ? 'Consultar preço' : `R$ ${price.toFixed(2).replace('.', ',')}`
}
</script>

<template>
  <section id="servicos" class="bg-[#111111] px-4 py-12 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-6xl">
      <div class="mb-8 text-center">
        <p class="text-xs font-bold uppercase tracking-[0.26em] text-neon">Modalidades</p>
        <h2 class="mt-3 text-2xl font-black uppercase tracking-[-0.04em] text-white sm:text-3xl">
          Fórmulas para evoluir com mais foco
        </h2>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <article
          v-for="service in services"
          :key="service.id"
          class="flex h-full flex-col rounded-[24px] border border-white/10 bg-[#171717] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.18)]"
        >
          <span class="material-symbols-outlined mb-4 text-4xl text-neon">{{ service.icon }}</span>
          <h3 class="text-lg font-black uppercase text-white">{{ service.name }}</h3>
          <p class="mt-3 flex-1 text-sm leading-6 text-gray-300">
            {{ service.description }}
          </p>

          <p class="mt-4 text-xs font-bold uppercase tracking-[0.18em] text-neon">
            {{ formatServicePrice(service.price) }}
          </p>

          <a
            :href="buildWhatsAppUrl('Olá, gostaria de saber mais sobre ' + service.name + '.', service.name)"
            class="mt-5 inline-flex w-fit rounded-full border border-neon/40 bg-neon/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-neon transition hover:bg-neon hover:text-black"
          >
            Falar no WhatsApp
          </a>
        </article>
      </div>
    </div>
  </section>
</template>
