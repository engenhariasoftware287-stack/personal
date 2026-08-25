<script setup lang="ts">
import { ref, computed } from 'vue'
import ShopHeader from './shop/ShopHeader.vue'
import ShopSidebar from './shop/ShopSidebar.vue'
import ShopProductGrid from './shop/ShopProductGrid.vue'
import type { ShopProduct } from './shop/ShopProductCard.vue'

const allProducts = ref<ShopProduct[]>([
  {
    id: 1,
    name: 'Whey Protein Isolado Pro (900g)',
    price: 35.0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDUikxdG5UxdZoJcKoG7HysiOetTSzpClX5i0V_eK6N6iC4DpI002xYti0eGR8vUH7xiKTpcPw-njZPq6OgttsKz51h96fg_dG0pWyIGZqD_jhrWo632GRBgWGT-rRKm39wyot6xmIiEv1mUJhiJyFjTRp8fp0h_m2aldoqx8GaXO3rj385_nJQ4YIVQEPzsFv_URIobswFn5kAdQKKtaufReuwivYXeRBVzyOpqn0NNRLwBeISatSi',
    category: 'supplements',
    sizes: []
  },
  {
    id: 2,
    name: 'Camiseta Tech Performance Masculina',
    price: 45.0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCkvSOO7DIj-oh3rZ8A--DB16B0Zz740lZzNmuQCe7bGVS7tNAkRmb6Vy1-oaQs74GwH77miy_u-8LpdysmOGR51ca9bJlIo8AP-VFSA2F82x3eic0wvHq9EjmwakEbqC2VsQKawKRSebgjaowUL3Z4NyV4vwQVi_sUvRRGcNovVjd2bZizKlKEznYoI0NLzTcG2leYiyku5yTH1Ukw4nvfkdXoYzr80KijO7dKJYoVjBCVXaDAxc-',
    category: 'clothing',
    sizes: ['M', 'G', 'GG']
  },
  {
    id: 3,
    name: 'Kit de Elásticos de Resistência (5 Peças)',
    price: 25.0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASzpezlukin9jWLzLhUQl255DgzSV9CCiTztbJZpligVr1YISyKqgCuOzBsi6S2xf3MUoD4jEdQYlLB5z6WqPhOZdK2tO1m1Rm2GFf1E2_serB4k2v9zDETOKyOP9Pes9pCWEcNb0L6tTYepJpE8WeZ5EjKHWuxAjjtDb2Fa44kMNLpz8s7HFjeUIhb1u1aPvjSXiVXKo94QGTn6Riu2AkE_tBdHPWZdoCM_QxCpcQfiO_BiGqMxZ6',
    category: 'accessories',
    sizes: []
  },
  {
    id: 4,
    name: 'Rolo de Liberação Miofascial Foam Roller',
    price: 25.0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAHulXjcDEJ-kw2h-0eBEqIjcEkYfVbiwSJ8Ahy0drj5gkPsDh0EEJ9oNZ_WCM8FBqtOLgjTBfYzaDK0vh__fpvVCoXXOLqShJN6oq_UeOEkQJUjRiGPgKCNx_0cUeBIfrHdyO5UaBUbtTDBYgAZxWYWfMIoM1CmuzcPQLxsHnLDSVqGKSecI4l8Q5rUiG0K5zKK7jAiKXmswsQXBp_6gBR803zxjcwostzXVbnwsZueYA63vG5FKMK',
    category: 'accessories',
    sizes: []
  },
  {
    id: 5,
    name: 'Camiseta Tech Dry-Fit Feminina',
    price: 18.0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBCkvSOO7DIj-oh3rZ8A--DB16B0Zz740lZzNmuQCe7bGVS7tNAkRmb6Vy1-oaQs74GwH77miy_u-8LpdysmOGR51ca9bJlIo8AP-VFSA2F82x3eic0wvHq9EjmwakEbqC2VsQKawKRSebgjaowUL3Z4NyV4vwQVi_sUvRRGcNovVjd2bZizKlKEznYoI0NLzTcG2leYiyku5yTH1Ukw4nvfkdXoYzr80KijO7dKJYoVjBCVXaDAxc-',
    category: 'clothing',
    sizes: ['P', 'M', 'G']
  },
  {
    id: 6,
    name: 'Anilha Olímpica Emborrachada',
    price: 25.0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAOoMnfUqMtzmNj_wRlyOcLDsi7Knr4BPTYv5T5cqsWzHyIvJW8Cz8iXhgpUD6c6szs-03UQucmCq2-b7kmLddadwpgYiu0hwOhvcRENaHJcWikWVg7etaRAW7FHOvBMNFkrCMmH8-S5GaMbTFfHGSF14q0ycAFskcMaM1uNplTuaQV2b10Ihe_Tab5FtWE3UldMLav80uotj0uTkEzAckr2gHIh1uhUV8jFY5tLebDTEYL4hJNInda',
    category: 'accessories',
    sizes: []
  },
  {
    id: 7,
    name: 'Camiseta Performance Treino - Black Edition',
    price: 29.0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDz0bczf620aJJuszATjsqJh-bMbQcymSdK1ZIESt95EnTx7aCPbVW_xsMX7WQLtU1QiozL58ILJxyW6tasASy_z7uMqISpHTd74HcINh1wpdrCJKgbjgCO0rqdRlD07UML9ttNHimYi7os8fRpj7V6RkyLeWWzf0ya1VJ3zkQuEaFVkVrajJl2389o9JKZHkZdPbu647PgaeWWecmjxWyrU_EyvEte4nDxqvQU8sejs3-ogeRsWVN7',
    category: 'clothing',
    sizes: ['P', 'M', 'G', 'GG']
  },
  {
    id: 8,
    name: 'Kit Super Bands de Alta Tensão',
    price: 25.0,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuASzpezlukin9jWLzLhUQl255DgzSV9CCiTztbJZpligVr1YISyKqgCuOzBsi6S2xf3MUoD4jEdQYlLB5z6WqPhOZdK2tO1m1Rm2GFf1E2_serB4k2v9zDETOKyOP9Pes9pCWEcNb0L6tTYepJpE8WeZ5EjKHWuxAjjtDb2Fa44kMNLpz8s7HFjeUIhb1u1aPvjSXiVXKo94QGTn6Riu2AkE_tBdHPWZdoCM_QxCpcQfiO_BiGqMxZ6',
    category: 'accessories',
    sizes: []
  }
])

const selectedCategory = ref('all')
const selectedSizes = ref<string[]>([])
const minPrice = ref(0)
const maxPrice = ref(100)
const cartCount = ref(1)
const toastMessage = ref('')

const filteredProducts = computed(() => {
  return allProducts.value.filter((product) => {
    // Category filter
    if (selectedCategory.value !== 'all' && product.category !== selectedCategory.value) {
      return false
    }
    // Size filter
    if (selectedSizes.value.length > 0 && product.sizes.length > 0) {
      const hasSize = selectedSizes.value.some((size) => product.sizes.includes(size))
      if (!hasSize) return false
    }
    // Price filter
    if (product.price < minPrice.value || product.price > maxPrice.value) {
      return false
    }
    return true
  })
})

function handleAddToCart(product: ShopProduct) {
  cartCount.value++
  toastMessage.value = `"${product.name}" adicionado ao carrinho!`
  setTimeout(() => {
    toastMessage.value = ''
  }, 3000)
}
</script>

<template>
  <!-- BEGIN: Shop Section (#shop) -->
  <section id="shop" class="py-20 bg-apex-bg text-apex-textPrimary">
    <div class="max-w-[1200px] mx-auto px-4 sm:px-6 mb-6">
      <h2 class="text-3xl font-extrabold text-slate-800 tracking-wide uppercase">
        Loja Virtual - Fitness Gear
      </h2>
      <p class="text-sm text-slate-500 mt-1">
        Equipamentos e suplementação de alta performance para impulsionar seus treinos.
      </p>
    </div>

    <!-- Main Container Card -->
    <main
      class="max-w-[1200px] mx-auto bg-white rounded-xl shadow-[0_4px_25px_rgba(0,0,0,0.06)] overflow-hidden border border-gray-100 flex flex-col min-h-[800px] mx-4 sm:mx-auto"
    >
      <!-- Shop Top Header -->
      <ShopHeader
        :cart-count="cartCount"
        :active-category="selectedCategory"
        @select-category="selectedCategory = $event"
        @open-cart="toastMessage = `Seu carrinho contém ${cartCount} item(ns)`"
      />

      <!-- Content Area (Sidebar + Product Grid) -->
      <div class="flex flex-col lg:flex-row flex-1 p-6 sm:p-8 gap-8">
        <!-- Sidebar Filter -->
        <ShopSidebar
          v-model:selected-category="selectedCategory"
          v-model:selected-sizes="selectedSizes"
          v-model:min-price="minPrice"
          v-model:max-price="maxPrice"
        />

        <!-- Product Grid -->
        <ShopProductGrid
          :products="filteredProducts"
          @add-to-cart="handleAddToCart"
        />
      </div>
    </main>

    <!-- Toast Notification -->
    <div
      v-if="toastMessage"
      class="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-lg shadow-2xl flex items-center gap-3 border border-apex-orange animate-bounce"
    >
      <i class="fa-solid fa-circle-check text-apex-orange text-lg"></i>
      <span class="text-sm font-semibold">{{ toastMessage }}</span>
    </div>
  </section>
  <!-- END: Shop Section -->
</template>
