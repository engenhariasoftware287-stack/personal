<script setup lang="ts">
import { computed, ref } from 'vue'
import { buildWhatsAppUrl } from '~/data/config'
import { productCategories, products } from '~/data/products'

const selectedCategory = ref('Todos')
const search = ref('')

const filteredProducts = computed(() => {
  const query = search.value.trim().toLowerCase()

  return products.filter((product) => {
    const matchesCategory = selectedCategory.value === 'Todos' || product.category === selectedCategory.value.toLowerCase()
    const haystack = `${product.name} ${product.description} ${product.category}`.toLowerCase()
    const matchesSearch = !query || haystack.includes(query)

    return matchesCategory && matchesSearch
  })
})

function formatPrice(product: { price: number | null; unit?: string }) {
  if (product.price === null || product.price === undefined) {
    return product.unit || 'Consultar preço'
  }

  return `R$ ${product.price.toFixed(2).replace('.', ',')}`
}
</script>

<template>
  <section id="planos" class="bg-[#141414] px-4 py-12 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-6xl">
      <div class="mb-6 text-center">
        <p class="text-xs font-bold uppercase tracking-[0.26em] text-neon">Planos e destaque</p>
        <h2 class="mt-3 text-2xl font-black uppercase tracking-[-0.04em] text-white sm:text-3xl">
          Produtos e planos que fazem sentido para a sua rotina
        </h2>
      </div>

      <div class="mb-5 overflow-x-auto pb-2">
        <div class="flex min-w-max gap-2">
          <button
            v-for="category in productCategories"
            :key="category"
            type="button"
            :class="[
              'rounded-full border px-4 py-2 text-[10px] font-black uppercase tracking-[0.16em] transition',
              selectedCategory === category
                ? 'border-neon bg-neon text-black'
                : 'border-white/10 bg-white/5 text-gray-200 hover:border-neon/50 hover:text-neon'
            ]"
            @click="selectedCategory = category"
          >
            {{ category }}
          </button>
        </div>
      </div>

      <div class="mb-6 flex justify-end">
        <label class="relative block w-full max-w-md">
          <span class="sr-only">Buscar</span>
          <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-base text-gray-400">search</span>
          <input
            v-model="search"
            type="text"
            placeholder="Buscar"
            class="w-full rounded-full border border-white/10 bg-[#101010] py-3 pl-10 pr-4 text-sm text-white placeholder:text-gray-500 focus:border-neon focus:outline-none"
          />
        </label>
      </div>

      <div class="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <article
          v-for="product in filteredProducts"
          :key="product.id"
          class="overflow-hidden rounded-[26px] border border-white/10 bg-[#171717] shadow-[0_18px_40px_rgba(0,0,0,0.18)]"
        >
          <div class="relative h-48 overflow-hidden">
            <img :src="product.image" :alt="product.name" class="h-full w-full object-cover" />
            <span class="absolute left-3 top-3 rounded-full border border-neon/30 bg-[#111111]/80 px-2 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-neon">
              {{ product.category }}
            </span>
          </div>

          <div class="flex h-full flex-col p-4">
            <h3 class="text-base font-black uppercase leading-snug text-white">{{ product.name }}</h3>
            <p class="mt-2 text-sm leading-6 text-gray-300">{{ product.description }}</p>

            <div class="mt-5 flex items-end justify-between gap-3">
              <div>
                <p class="text-xs uppercase tracking-[0.18em] text-gray-400">Preço</p>
                <p class="text-lg font-black text-neon">{{ formatPrice(product) }}</p>
              </div>

              <a
                :href="buildWhatsAppUrl('Olá, gostaria de saber mais sobre {produto}.', product.name)"
                class="inline-flex rounded-full bg-neon px-3 py-2 text-[10px] font-black uppercase tracking-[0.14em] text-black transition hover:bg-[#99cc00]"
              >
                Falar no WhatsApp
              </a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>
</template>
