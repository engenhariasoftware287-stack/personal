<script setup lang="ts">
import { successStoriesEnabled } from '~/data/config'

const stories = [
  {
    clientName: 'Cliente provisório',
    transformation: 'Resultado a confirmar',
    quote: 'Depoimento provisório. Conteúdo será ativado quando o estabelecimento confirmar os dados reais.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=900&q=80',
    progressPercent: 0
  }
]
</script>

<template>
  <section v-if="successStoriesEnabled" class="py-20 bg-black">
    <div class="container mx-auto px-6">
      <h2 class="text-3xl font-bold text-center mb-12 uppercase tracking-wide">
        HISTÓRIAS DE SUCESSO
      </h2>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StoryCard
          v-for="(story, index) in stories"
          :key="index"
          :client-name="story.clientName"
          :transformation="story.transformation"
          :quote="story.quote"
          :image="story.image"
          :progress-percent="story.progressPercent"
        />
      </div>
    </div>
  </section>
</template>
