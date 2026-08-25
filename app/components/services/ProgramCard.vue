<script setup lang="ts">
interface ProgramProps {
  icon: string
  title: string
  features: string[]
}

defineProps<ProgramProps>()
</script>

<template>
  <div class="flex flex-col items-center md:items-start text-center md:text-left">
    <div class="text-ep-gold text-4xl mb-6 select-none">
      <span class="material-symbols-outlined text-5xl text-ep-gold">
        {{ icon }}
      </span>
    </div>
    <h3 class="text-2xl font-bold text-white mb-6 tracking-wide">
      {{ title }}
    </h3>
    <ul class="space-y-4 text-gray-300">
      <li
        v-for="(feature, index) in features"
        :key="index"
        class="flex items-center justify-center md:justify-start gap-3 text-sm md:text-base"
      >
        <i class="fas fa-check text-ep-gold text-sm flex-shrink-0"></i>
        <span>{{ feature }}</span>
      </li>
    </ul>
  </div>
</template>
