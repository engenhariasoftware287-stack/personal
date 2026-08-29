<script setup lang="ts">
const items = [
  { label: 'Início', href: '#inicio', icon: 'home' },
  { label: 'Serviços', href: '#servicos', icon: 'fitness_center' },
  { label: 'Planos', href: '#planos', icon: 'inventory_2' },
  { label: 'Localização', href: '#localizacao', icon: 'location_on' }
]
</script>

<template>
  <nav class="fixed inset-x-0 bottom-0 z-50 border-t border-white/10 bg-black/90 px-2 pb-[max(env(safe-area-inset-bottom),0.75rem)] pt-2 backdrop-blur-md md:hidden">
    <div class="mx-auto grid max-w-md grid-cols-4 gap-1">
      <a
        v-for="item in items"
        :key="item.label"
        :href="item.href"
        class="flex flex-col items-center justify-center rounded-2xl px-2 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-gray-300 transition hover:text-neon"
      >
        <span class="material-symbols-outlined text-xl text-current">{{ item.icon }}</span>
        <span class="mt-1">{{ item.label }}</span>
      </a>
    </div>
  </nav>
</template>
