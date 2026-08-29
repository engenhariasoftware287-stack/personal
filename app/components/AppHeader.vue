<script setup lang="ts">
import { ref } from 'vue'
import { businessInfo, buildWhatsAppUrl } from '~/data/config'

const isMobileMenuOpen = ref(false)

const navLinks = [
  { name: 'Início', href: '#inicio' },
  { name: 'Serviços', href: '#servicos' },
  { name: 'Planos', href: '#planos' },
  { name: 'Sobre', href: '#about' },
  { name: 'Localização', href: '#localizacao' }
]

const ctaHref = buildWhatsAppUrl('Olá, gostaria de saber mais sobre os planos.')
</script>

<template>
  <header class="fixed top-0 z-50 w-full border-b border-white/10 bg-black/85 backdrop-blur-md">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
      <a href="#inicio" class="flex items-center gap-2 text-white">
        <span class="flex h-9 w-9 items-center justify-center rounded-full border border-neon/50 bg-neon/10 text-base text-neon">⚡</span>
        <span class="flex flex-col leading-none">
          <span class="text-sm font-black tracking-[0.18em] uppercase">{{ businessInfo.name }}</span>
          <span class="text-[9px] font-bold uppercase tracking-[0.26em] text-neon">Personal Trainer</span>
        </span>
      </a>

      <nav class="hidden items-center gap-6 md:flex">
        <a
          v-for="link in navLinks"
          :key="link.name"
          :href="link.href"
          class="text-xs font-bold uppercase tracking-[0.18em] text-gray-300 transition hover:text-neon"
        >
          {{ link.name }}
        </a>
      </nav>

      <div class="flex items-center gap-3">
        <a
          :href="ctaHref"
          class="hidden rounded-full bg-neon px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] text-black transition hover:bg-[#99cc00] sm:inline-flex"
        >
          Falar no WhatsApp
        </a>

        <button
          class="inline-flex items-center justify-center rounded-full border border-white/10 p-2 text-gray-200 md:hidden"
          aria-label="Abrir menu"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
        >
          <span class="material-symbols-outlined text-xl">
            {{ isMobileMenuOpen ? 'close' : 'menu' }}
          </span>
        </button>
      </div>
    </div>

    <div v-if="isMobileMenuOpen" class="border-t border-white/10 bg-black/95 px-4 py-4 md:hidden">
      <div class="space-y-3">
        <a
          v-for="link in navLinks"
          :key="link.name"
          :href="link.href"
          class="block rounded-xl border border-white/5 px-3 py-2 text-sm font-bold uppercase tracking-[0.16em] text-gray-200"
          @click="isMobileMenuOpen = false"
        >
          {{ link.name }}
        </a>
        <a
          :href="ctaHref"
          class="mt-3 inline-flex w-full justify-center rounded-full bg-neon px-4 py-3 text-xs font-black uppercase tracking-[0.16em] text-black"
          @click="isMobileMenuOpen = false"
        >
          Falar no WhatsApp
        </a>
      </div>
    </div>
  </header>
</template>
