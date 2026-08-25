<script setup lang="ts">
interface AboutHeroProps {
  titleHtml?: string
  subtitle?: string
  backgroundImage?: string
}

withDefaults(defineProps<AboutHeroProps>(), {
  titleHtml: '<span class="text-brand-green">Sobre Mim</span> –<br/>Personal<br/>Trainer Feminina',
  subtitle: 'Dedicação, Ciência e Resultados Excepcionais.',
  backgroundImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD1B74rHFmrJfdwJqJsZEWPzP1MyBhT7Xle5gC0QNBel419t1Cq2RU-fclxWQ5BGjrgPbzIOl96Z5BasBlF3FLKrkYZW-VXez0cCtMQOW1IiMxXgUd2ZG9AfVv28laUZGWRQMjohjyW63uPk6yMq2SWqITjxQSlawR01tUDmRgVcmpIF0RSz4lloT-diFfHFmh1bpgOpqYr-G0JtjrziFTeBU4jiFcI1ug6cctvykm_lGuyQujqWC07'
})
</script>

<template>
  <!-- BEGIN: About Hero Section -->
  <section class="relative h-[600px] w-full bg-brand-darker overflow-hidden">
    <!-- Background Image -->
    <img
      :src="backgroundImage"
      alt="Personal Trainer Aline"
      class="absolute inset-0 w-full h-full object-cover object-center opacity-60"
    />
    <div class="absolute inset-0 hero-overlay"></div>

    <!-- Content -->
    <div class="relative max-w-7xl mx-auto h-full px-6 sm:px-8 flex flex-col justify-center">
      <h2
        class="text-5xl sm:text-6xl md:text-7xl font-black uppercase leading-tight mb-4 max-w-3xl"
        v-html="titleHtml"
      ></h2>
      <div class="w-16 h-1 bg-brand-green mb-6"></div>
      <p class="text-lg sm:text-xl text-gray-300 font-medium">
        {{ subtitle }}
      </p>
    </div>
  </section>
  <!-- END: About Hero Section -->
</template>
