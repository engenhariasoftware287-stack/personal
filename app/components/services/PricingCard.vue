<script setup lang="ts">
interface PricingProps {
  name: string
  price: string | number
  period: string
  monthlyBreakdown?: string
  features: string[]
  recommended?: boolean
  buttonText?: string
  buttonHref?: string
}

withDefaults(defineProps<PricingProps>(), {
  recommended: false,
  buttonText: 'Comprar Agora',
  buttonHref: '#'
})
</script>

<template>
  <!-- Recommended Plan -->
  <div
    v-if="recommended"
    class="bg-white rounded-xl shadow-2xl transform md:scale-105 z-10 overflow-hidden text-center relative border-2 border-ep-gold"
  >
    <div
      class="bg-ep-gold text-xs font-bold uppercase tracking-wider py-2 w-full absolute top-0 left-0 text-white shadow-sm"
    >
      Recomendado
    </div>
    <div class="p-8 pt-12">
      <h3 class="text-sm font-bold tracking-widest text-ep-black uppercase mb-4">
        {{ name }}
      </h3>
      <div class="flex flex-col justify-center items-center mb-2">
        <div class="flex items-baseline">
          <span class="text-lg font-bold text-ep-black mr-1">R$</span>
          <span class="text-5xl font-black text-ep-black">{{ price }}</span>
          <span class="text-gray-600 font-medium ml-1">{{ period }}</span>
        </div>
        <span v-if="monthlyBreakdown" class="text-sm text-gray-500 mt-1 font-semibold">
          {{ monthlyBreakdown }}
        </span>
      </div>
      <div class="border-t border-gray-200 pt-6 mt-6 mb-8 space-y-4 text-sm text-ep-black font-medium">
        <p v-for="(feature, index) in features" :key="index">
          {{ feature }}
        </p>
      </div>
      <a
        :href="buttonHref"
        class="block w-full bg-ep-gold hover:bg-yellow-600 text-ep-black font-bold py-3 px-4 rounded shadow-md transition-colors text-center uppercase tracking-wide"
      >
        {{ buttonText }}
      </a>
    </div>
  </div>

  <!-- Standard Plan -->
  <div
    v-else
    class="bg-ep-light-gray rounded-xl p-8 border border-gray-700 text-center flex flex-col justify-between"
  >
    <div>
      <h3 class="text-sm font-semibold tracking-widest text-gray-400 uppercase mb-4">
        {{ name }}
      </h3>
      <div class="flex flex-col justify-center items-center mb-6">
        <div class="flex items-baseline">
          <span class="text-lg font-medium text-white mr-1">R$</span>
          <span class="text-4xl font-bold text-white">{{ price }}</span>
          <span class="text-gray-400 ml-1">{{ period }}</span>
        </div>
        <span v-if="monthlyBreakdown" class="text-sm text-gray-400 mt-1">
          {{ monthlyBreakdown }}
        </span>
      </div>
      <div class="border-t border-gray-700 pt-6 mb-8 space-y-4 text-sm text-gray-300">
        <p v-for="(feature, index) in features" :key="index">
          {{ feature }}
        </p>
      </div>
    </div>
    <a
      :href="buttonHref"
      class="block w-full bg-ep-gold hover:bg-yellow-600 text-ep-black font-bold py-3 px-4 rounded transition-colors text-center uppercase tracking-wide"
    >
      {{ buttonText }}
    </a>
  </div>
</template>
