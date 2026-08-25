<script setup lang="ts">
interface AboutJourneyProps {
  title?: string
  paragraphs?: string[]
  trainingImage?: string
  trainingImageAlt?: string
}

withDefaults(defineProps<AboutJourneyProps>(), {
  title: 'Minha Jornada',
  paragraphs: () => [
    'Minha trajetória como Personal Trainer é fundamentada na paixão pelo movimento humano e no compromisso rigoroso com a ciência do esporte. Desenvolvi uma metodologia exclusiva focada em extrair o potencial máximo de cada aluna através de treinos individualizados, periodização inteligente e estratégias integradas.',
    'Ao longo dos anos, acumulei certificações de alta performance, guiando centenas de alunas a superarem seus limites com segurança, disciplina e resultados sustentáveis a longo prazo.'
  ],
  trainingImage: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmLVJUoHOrobQ_zSO4yXMYmR-vSrLGwuRklISGc_4DOIAJdLV8_eAZQ77cJTC3aMPLpb0NY4MkJ8FGc72N2Ab7QDVbh0M1hi-GAuLuEq6bUnerfvQSncyfwGR6JqAIu-xZu7ieKWnPdbRusWLYz06vNu6ZNn9IIDHkyFdbQ9pleMXBXsX0pn1ER3g4jFFThk3aBFk_Frf8grCFZgHy7ESBfq49fYvwtQyTxNGszLCszxinRdSa7Rls',
  trainingImageAlt: 'Sessão de treinamento de alta performance'
})
</script>

<template>
  <div class="flex flex-col gap-8">
    <!-- Text Content -->
    <div>
      <h3 class="text-2xl sm:text-3xl font-bold text-brand-green uppercase mb-6 tracking-wide">
        {{ title }}
      </h3>
      <div class="space-y-4 text-gray-300 leading-relaxed text-sm md:text-base">
        <p v-for="(paragraph, index) in paragraphs" :key="index">
          {{ paragraph }}
        </p>
      </div>
    </div>

    <!-- Training Image -->
    <div class="rounded-lg border-2 border-brand-green p-1 overflow-hidden h-[340px] sm:h-[400px] shadow-[0_0_20px_rgba(132,204,22,0.2)]">
      <img
        :src="trainingImage"
        :alt="trainingImageAlt"
        class="w-full h-full object-cover rounded transition-transform duration-300 hover:scale-105"
      />
    </div>
  </div>
</template>
