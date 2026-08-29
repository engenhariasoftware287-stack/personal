<script setup lang="ts">
import { businessInfo, buildWhatsAppUrl } from '~/data/config'

const currentYear = new Date().getFullYear()
</script>

<template>
  <footer id="contact" class="border-t border-white/10 bg-[#101010] px-4 pb-24 pt-12 sm:px-6 lg:px-8 lg:pb-10">
    <div class="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
      <div>
        <p class="text-xs font-bold uppercase tracking-[0.26em] text-neon">ALINE</p>
        <h3 class="mt-3 text-xl font-black uppercase text-white">Personal trainer</h3>
        <p class="mt-3 text-sm leading-6 text-gray-300">
          Treinamento focado em performance, rotina e consistência para a sua evolução.
        </p>
      </div>

      <div>
        <h4 class="text-xs font-bold uppercase tracking-[0.24em] text-white">Contato</h4>
        <ul class="mt-4 space-y-3 text-sm text-gray-300">
          <li>{{ businessInfo.whatsapp }}</li>
          <li>{{ businessInfo.phoneDisplay }}</li>
          <li>{{ businessInfo.hours }}</li>
        </ul>
      </div>

      <div>
        <h4 class="text-xs font-bold uppercase tracking-[0.24em] text-white">Local</h4>
        <ul class="mt-4 space-y-3 text-sm text-gray-300">
          <li>{{ businessInfo.address }}</li>
          <li>{{ businessInfo.neighborhood }}</li>
          <li>
            <a :href="buildWhatsAppUrl('Olá, gostaria de saber mais sobre o atendimento.')" class="text-neon">Falar no WhatsApp</a>
          </li>
        </ul>
      </div>
    </div>

    <div class="mx-auto mt-8 flex max-w-6xl flex-col gap-3 border-t border-white/10 pt-6 text-xs text-gray-400 sm:flex-row sm:items-center sm:justify-between">
      <p>© {{ currentYear }} {{ businessInfo.name }}. Todos os direitos reservados.</p>
      <div class="flex gap-4">
        <a href="#inicio" class="transition hover:text-neon">Início</a>
        <a href="#servicos" class="transition hover:text-neon">Serviços</a>
        <a href="#planos" class="transition hover:text-neon">Planos</a>
      </div>
    </div>
  </footer>
</template>
