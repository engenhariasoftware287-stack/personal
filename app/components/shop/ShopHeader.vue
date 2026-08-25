<script setup lang="ts">
interface ShopHeaderProps {
  cartCount: number
  activeCategory: string
}

defineProps<ShopHeaderProps>()

const emit = defineEmits<{
  (e: 'selectCategory', category: string): void
  (e: 'openCart'): void
}>()

const categories = [
  { id: 'all', name: 'Todos' },
  { id: 'supplements', name: 'Suplementos' },
  { id: 'clothing', name: 'Vestuário' },
  { id: 'accessories', name: 'Acessórios' }
]
</script>

<template>
  <header class="bg-apex-navy text-white px-8 py-5 flex items-center justify-between flex-wrap gap-4">
    <!-- Logo -->
    <div class="flex items-center gap-2 select-none">
      <svg class="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2L2 22h20L12 2zm0 4.5l6.5 13h-13L12 6.5z" />
        <path class="text-apex-orange" d="M12 12l3 6H9l3-6z" />
      </svg>
      <div class="flex flex-col leading-tight">
        <span class="font-bold text-lg tracking-wide uppercase">Apex</span>
        <span class="text-apex-orange text-xs font-bold tracking-widest uppercase">Fitness</span>
      </div>
    </div>

    <!-- Navigation Filters -->
    <nav class="flex items-center gap-6 text-sm font-medium">
      <button
        v-for="cat in categories"
        :key="cat.id"
        :class="[
          'transition-colors pb-1',
          activeCategory === cat.id
            ? 'text-apex-orange border-b-2 border-apex-orange font-bold'
            : 'text-gray-300 hover:text-white'
        ]"
        @click="emit('selectCategory', cat.id)"
      >
        {{ cat.name }}
      </button>
    </nav>

    <!-- Cart Icon with Badge -->
    <div
      class="relative cursor-pointer select-none p-1"
      @click="emit('openCart')"
      title="Ver Carrinho"
    >
      <i class="fa-solid fa-cart-shopping text-xl text-gray-300 hover:text-white transition-colors"></i>
      <span
        class="absolute -top-2 -right-3 bg-apex-orange text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full shadow"
      >
        {{ cartCount }}
      </span>
    </div>
  </header>
</template>
