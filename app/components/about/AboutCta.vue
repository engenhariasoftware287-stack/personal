<script setup lang="ts">
interface AboutCtaProps {
  buttonText?: string
  href?: string
}

withDefaults(defineProps<AboutCtaProps>(), {
  buttonText: 'Comece Sua Transformação',
  href: '#contact'
})
</script>

<template>
  <div class="flex justify-center mt-20 mb-8">
    <div class="border border-gray-600 p-2 rounded-lg inline-block">
      <a
        :href="href"
        class="inline-block bg-brand-green text-black font-bold uppercase tracking-wider py-4 px-8 sm:px-12 rounded hover:bg-brand-greenHover transition-all shadow-[0_0_20px_rgba(132,204,22,0.35)] hover:scale-105 text-center text-sm sm:text-base"
      >
        {{ buttonText }}
      </a>
    </div>
  </div>
</template>
