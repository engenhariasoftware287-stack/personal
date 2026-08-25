<script setup lang="ts">
interface StoryProps {
  clientName: string
  transformation: string
  quote: string
  image: string
  imageAlt?: string
  progressPercent?: number
}

withDefaults(defineProps<StoryProps>(), {
  progressPercent: 80
})
</script>

<template>
  <div class="bg-[var(--bg-card)] rounded-xl p-4 flex flex-col justify-between">
    <div>
      <img
        :src="image"
        :alt="imageAlt || `${clientName} Transformation`"
        class="w-full rounded-lg mb-4 object-cover h-64"
      />
      <p class="text-sm text-gray-400 mb-1">{{ clientName }}</p>
      <p class="font-bold text-lg mb-2 uppercase text-white">{{ transformation }}</p>
      <p class="text-xs text-gray-500 italic">
        "{{ quote }}"
      </p>
    </div>
    <div class="w-full bg-gray-700 h-1 mt-4 rounded-full overflow-hidden">
      <div
        class="bg-neon h-full transition-all duration-500"
        :style="{ width: `${progressPercent}%` }"
      ></div>
    </div>
  </div>
</template>
