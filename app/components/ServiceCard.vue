<script setup lang="ts">
interface ServiceProps {
  icon: string
  title: string
  description: string
  linkText?: string
  linkHref?: string
}

withDefaults(defineProps<ServiceProps>(), {
  linkText: 'SAIBA MAIS',
  linkHref: '#'
})
</script>

<template>
  <div class="bg-[var(--bg-card)] border border-gray-800 rounded-2xl p-8 text-center flex flex-col items-center hover:border-neon transition duration-300">
    <span class="material-symbols-outlined text-neon text-5xl mb-4 select-none">
      {{ icon }}
    </span>
    <h3 class="text-xl font-bold mb-3 uppercase tracking-wide text-white">
      {{ title }}
    </h3>
    <p class="text-gray-400 text-sm mb-6 flex-grow">
      {{ description }}
    </p>
    <a
      :href="linkHref"
      class="border-2 border-gray-600 text-gray-300 px-6 py-2 rounded-full text-xs font-bold uppercase hover:border-neon hover:text-neon transition w-full block text-center"
    >
      {{ linkText }}
    </a>
  </div>
</template>
