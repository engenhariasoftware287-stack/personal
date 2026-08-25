<script setup lang="ts">
export interface ShopProduct {
  id: number
  name: string
  price: number
  image: string
  category: string
  sizes: string[]
}

defineProps<{
  product: ShopProduct
}>()

const emit = defineEmits<{
  (e: 'addToCart', product: ShopProduct): void
}>()
</script>

<template>
  <article
    class="bg-white border border-gray-200 rounded-lg p-4 flex flex-col hover:shadow-lg transition-all duration-300 group"
  >
    <!-- Product Image Container -->
    <div
      class="bg-gray-50 rounded-md mb-4 flex items-center justify-center h-48 p-4 overflow-hidden"
    >
      <img
        :src="product.image"
        :alt="product.name"
        class="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
      />
    </div>

    <!-- Product Info -->
    <div class="flex flex-col flex-1">
      <h4 class="text-sm text-slate-800 mb-1 line-clamp-2 font-bold min-h-[40px]">
        {{ product.name }}
      </h4>
      <span class="font-extrabold text-slate-900 text-lg mb-4">
        R$ {{ product.price.toFixed(2).replace('.', ',') }}
      </span>

      <!-- Action Button -->
      <div class="mt-auto">
        <button
          class="w-full bg-apex-orange hover:bg-orange-600 text-white text-xs sm:text-sm font-bold py-2.5 px-4 rounded flex items-center justify-between transition-colors shadow-sm active:scale-95"
          @click="emit('addToCart', product)"
        >
          <span>ADICIONAR AO CARRINHO</span>
          <i class="fa-solid fa-cart-plus text-base"></i>
        </button>
      </div>
    </div>
  </article>
</template>
