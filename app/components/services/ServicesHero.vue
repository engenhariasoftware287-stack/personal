<script setup lang="ts">
interface ServicesHeroProps {
  title?: string
  subtitle?: string
  backgroundImage?: string
}

withDefaults(defineProps<ServicesHeroProps>(), {
  title: 'Serviços e<br/> Consultoria Fitness',
  subtitle: 'Alcance seus objetivos com planos de treino personalizados e consultoria especializada.',
  backgroundImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD9Nr0eAb82E2LCeGdeWJa8GWpnRb3RXwfnhLfrCTQWEstI3dfZ7dkEWO8BjkFqHN7TyvgWP43YJLHuG4BFvUJyqzoWIzPJ1ujlYn63iL91eC2J4ncOhdKYEs77ZIQGesBNC9w8FZuMtLNjF25JCifct3YpmvbmxkDQtY4j8nZ1_lK25b_eZCYUGbgoH9HW2GdnqdUSz2fcyFqbRlaeNWI2o5uIPRQjZ3Yz8-VI-AYwrOuSm9RDk3kS'
})
</script>

<template>
  <!-- BEGIN: Services Hero Section -->
  <section class="relative bg-ep-dark-gray overflow-hidden">
    <!-- Background Image with Gradient Overlay -->
    <div class="absolute inset-0 z-0">
      <img
        :src="backgroundImage"
        alt="Academia de alta performance"
        class="w-full h-full object-cover"
      />
      <div
        class="absolute inset-0 bg-gradient-to-r from-[#121316]/95 via-[#121316]/70 to-[#121316]/20"
      ></div>
    </div>

    <div class="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 flex items-center">
      <div class="max-w-2xl">
        <h1
          class="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          v-html="title"
        ></h1>
        <p class="text-lg text-gray-300 mb-8 max-w-lg leading-relaxed">
          {{ subtitle }}
        </p>
      </div>
    </div>
  </section>
  <!-- END: Services Hero Section -->
</template>
