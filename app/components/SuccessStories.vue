<script setup lang="ts">
const stories = [
  {
    clientName: 'Carlos',
    transformation: '-15kg, +massa muscular',
    quote: 'Consegui atingir o melhor físico da minha vida com acompanhamento focado e treinos inteligentes.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCrk63yInv04JIBSIVwaVzfHzRESdLfqazC1mRTRQJANFKHbanO6qvcQ56RTZiOWqTOM6BKaY_hnxT6TVm58iiq2q-OYpYwytNcjPkeBda1LaJtYWx5i2EZSdBgg8S4ONXziU3NNJ5RnggzGehUH53pQ2S-EkrciBC4ERL3TDMwDgu9o_Kh-6AazhSVe_WpfnAXQ6M07jo-ZbKIbAzyXgfvTGm_fckGGQ4XqPJNhX4pq5xHAaJbrhT',
    progressPercent: 80
  },
  {
    clientName: 'Eleanor',
    transformation: '-12kg, +definição',
    quote: 'A melhor decisão que tomei. A consultoria personalizada se encaixou perfeitamente na minha rotina.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCL0HrTKrPGy-x8XaWgDUvUXAtgex-S1MR3DujOq819dSl0lZsOpfuWD3wQ0vaB4-Bsa-6LpJlxNm-fZAWJdsZOxym5s7mRVP8d9OJJ5yLTio1Ej6cg-QsA4dHuPz93J2DAWEeYiEgidQQiPowJ0T72eHg654P8RIH6zWJbJf9yC_24LG5Dyq7vLirVrwsMKEmB8AZmE5zsvJcWXhBlNYC1NHMQw-RZkCsQa8YOxTJZq-EFSvMWVFbL',
    progressPercent: 80
  },
  {
    clientName: 'Alan',
    transformation: '+8kg de massa magra',
    quote: 'Resultados reais e consistentes. A metodologia de treino e suporte mudou totalmente minha disposição.',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDCrk63yInv04JIBSIVwaVzfHzRESdLfqazC1mRTRQJANFKHbanO6qvcQ56RTZiOWqTOM6BKaY_hnxT6TVm58iiq2q-OYpYwytNcjPkeBda1LaJtYWx5i2EZSdBgg8S4ONXziU3NNJ5RnggzGehUH53pQ2S-EkrciBC4ERL3TDMwDgu9o_Kh-6AazhSVe_WpfnAXQ6M07jo-ZbKIbAzyXgfvTGm_fckGGQ4XqPJNhX4pq5xHAaJbrhT',
    progressPercent: 80
  }
]
</script>

<template>
  <!-- BEGIN: Success Stories -->
  <section class="py-20 bg-black">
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
  <!-- END: Success Stories -->
</template>
