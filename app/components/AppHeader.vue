<script setup lang="ts">
import { ref } from 'vue'

const isMobileMenuOpen = ref(false)

const navLinks = [
  { name: 'INÍCIO', href: '#', active: true },
  { name: 'SOBRE', href: '#about', active: false },
  { name: 'SERVIÇOS', href: '#services', active: false },
  { name: 'LOJA', href: '#shop', active: false },
  { name: 'BLOG', href: '#blog', active: false },
  { name: 'CONTATO', href: '#contact', active: false }
]
</script>

<template>
  <!-- BEGIN: Header -->
  <header class="fixed w-full top-0 z-50 bg-black/90 backdrop-blur-sm border-b border-gray-800">
    <div class="container mx-auto px-6 py-4 flex justify-between items-center">
      <!-- Logo -->
      <a class="flex items-center gap-2.5 text-xl sm:text-2xl font-bold tracking-wider text-white group select-none" href="#">
        <svg class="w-7 h-7 sm:w-8 sm:h-8 text-neon transition-transform duration-300 group-hover:scale-110 group-hover:drop-shadow-[0_0_8px_rgba(179,255,0,0.5)] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M13 10V3L4 14h7v7l9-11h-7z" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
        </svg>
        <div class="flex flex-col sm:flex-row sm:items-baseline sm:gap-1.5 leading-none">
          <span class="font-black tracking-wider text-white">ALINE</span>
          <span class="font-bold text-[10px] sm:text-xs tracking-widest uppercase text-neon">PERSONAL TRAINER</span>
        </div>
      </a>

      <!-- Desktop Navigation -->
      <nav class="hidden md:flex gap-8">
        <a
          v-for="link in navLinks"
          :key="link.name"
          :href="link.href"
          :class="[
            'nav-link text-sm transition font-bold',
            link.active ? 'text-neon hover:text-white' : 'text-gray-300 hover:text-neon'
          ]"
        >
          {{ link.name }}
        </a>
      </nav>

      <!-- CTA Button & Mobile Menu Toggle -->
      <div class="flex items-center gap-4">
        <a
          class="bg-neon text-black px-6 py-2 rounded-full font-bold text-sm uppercase hover:bg-[#99cc00] transition inline-block"
          href="#"
        >
          AGENDAR AGORA
        </a>

        <!-- Mobile hamburger button -->
        <button
          class="md:hidden text-gray-300 hover:text-neon focus:outline-none"
          @click="isMobileMenuOpen = !isMobileMenuOpen"
          aria-label="Alternar navegação"
        >
          <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              v-if="!isMobileMenuOpen"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M4 6h16M4 12h16M4 18h16"
            />
            <path
              v-else
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>
    </div>

    <!-- Mobile Navigation Dropdown -->
    <div
      v-if="isMobileMenuOpen"
      class="md:hidden bg-black/95 border-b border-gray-800 px-6 py-4 space-y-3"
    >
      <a
        v-for="link in navLinks"
        :key="link.name"
        :href="link.href"
        :class="[
          'block nav-link text-sm transition font-bold py-1',
          link.active ? 'text-neon' : 'text-gray-300 hover:text-neon'
        ]"
        @click="isMobileMenuOpen = false"
      >
        {{ link.name }}
      </a>
    </div>
  </header>
  <!-- END: Header -->
</template>
