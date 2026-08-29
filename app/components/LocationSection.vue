<script setup lang="ts">
import { businessInfo } from '~/data/config'
</script>

<template>
  <section id="localizacao" class="bg-[#0f0f0f] px-4 py-12 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-6xl rounded-[28px] border border-white/10 bg-[#171717] p-4 shadow-[0_20px_40px_rgba(0,0,0,0.2)] sm:p-6">
      <div class="mb-6 text-center">
        <p class="text-xs font-bold uppercase tracking-[0.26em] text-neon">Onde estamos</p>
        <h2 class="mt-3 text-2xl font-black uppercase tracking-[-0.04em] text-white sm:text-3xl">
          Localização e contato
        </h2>
      </div>

      <div class="grid gap-6 md:grid-cols-[0.95fr_1.05fr]">
        <div class="rounded-[24px] border border-white/10 bg-[#101010] p-5">
          <p class="text-xs font-bold uppercase tracking-[0.2em] text-neon">Informações</p>
          <ul class="mt-4 space-y-3 text-sm text-gray-200">
            <li><span class="font-bold text-white">Nome:</span> {{ businessInfo.name }}</li>
            <li><span class="font-bold text-white">Endereço:</span> {{ businessInfo.address }}</li>
            <li><span class="font-bold text-white">Bairro:</span> {{ businessInfo.neighborhood }}</li>
            <li><span class="font-bold text-white">WhatsApp:</span> {{ businessInfo.whatsapp }}</li>
            <li><span class="font-bold text-white">Horário:</span> {{ businessInfo.hours }}</li>
          </ul>

          <a
            :href="businessInfo.mapsUrl || '#contact'"
            class="mt-6 inline-flex rounded-full bg-neon px-5 py-3 text-xs font-black uppercase tracking-[0.16em] text-black transition hover:bg-[#99cc00]"
          >
            Como chegar
          </a>
        </div>

        <div class="overflow-hidden rounded-[24px] border border-white/10 bg-[#101010] p-2">
          <div class="flex h-[260px] items-center justify-center rounded-[18px] border border-dashed border-white/10 bg-[radial-gradient(circle_at_center,_rgba(179,255,0,0.12),_transparent_55%)] text-center">
            <div>
              <p class="text-xs font-bold uppercase tracking-[0.26em] text-neon">Mapa</p>
              <p class="mt-3 text-lg font-black uppercase text-white">A definir</p>
              <p class="mt-2 text-sm text-gray-300">Link real do Google Maps será adicionado quando o local estiver confirmado.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
