<script setup lang="ts">
import ShopProductCard, { type ShopProduct } from './ShopProductCard.vue'

defineProps<{
  products: ShopProduct[]
}>()

const emit = defineEmits<{
  (e: 'addToCart', product: ShopProduct): void
}>()
</script>

<template>
  <section class="flex-1">
    <!-- Grid -->
    <div
      v-if="products.length > 0"
      class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
    >
      <ShopProductCard
        v-for="product in products"
        :key="product.id"
        :product="product"
        @add-to-cart="emit('addToCart', $event)"
      />
    </div>

    <!-- Empty State -->
    <div
      v-else
      class="flex flex-col items-center justify-center py-16 text-center text-gray-500 bg-gray-50 rounded-xl border border-dashed border-gray-300"
    >
      <i class="fa-solid fa-box-open text-5xl mb-4 text-gray-400"></i>
      <h3 class="text-lg font-bold text-gray-700 mb-1">Nenhum produto encontrado</h3>
      <p class="text-sm text-gray-500 max-w-sm">
        Tente ajustar seus filtros de categorias, tamanhos ou faixa de preço.
      </p>
    </div>
  </section>
</template>
