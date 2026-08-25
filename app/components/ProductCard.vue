<script setup lang="ts">
interface ProductProps {
  name: string
  price: string
  image: string
  imageAlt?: string
  buttonText?: string
}

withDefaults(defineProps<ProductProps>(), {
  buttonText: 'ADICIONAR AO CARRINHO'
})

const emit = defineEmits<{
  (e: 'addToCart', name: string): void
}>()
</script>

<template>
  <div class="bg-[var(--bg-card)] rounded-xl p-4 flex flex-col">
    <div class="bg-white rounded-lg p-4 mb-4 h-48 flex items-center justify-center overflow-hidden">
      <img
        :src="image"
        :alt="imageAlt || name"
        class="max-h-full object-contain transition-transform duration-300 hover:scale-105"
      />
    </div>
    <h4 class="font-bold text-lg mb-1 uppercase tracking-wide text-white">
      {{ name }}
    </h4>
    <p class="text-neon font-bold text-xl mb-4">
      {{ price }}
    </p>
    <button
      class="w-full bg-neon text-black py-2 rounded-full font-bold text-sm uppercase hover:bg-[#99cc00] transition mt-auto"
      @click="emit('addToCart', name)"
    >
      {{ buttonText }}
    </button>
  </div>
</template>
