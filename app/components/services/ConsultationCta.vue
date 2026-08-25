<script setup lang="ts">
interface ConsultationProps {
  avatar?: string
  quote?: string
  ctaText?: string
  ctaHref?: string
}

withDefaults(defineProps<ConsultationProps>(), {
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA43Vj90ZIp5iElXSHTfNMrJymp5n5UEAk1kAqzR1YZnsrV49bLYQRwDlqvNUUxTJM59uKBTAq_cUghKRAxGHfIkfvweSscnXHEKcP8GoP8ERiKLukqI4_sG0ih9Trv0UAD2Wb8S1ykETg3V7u17rruelYir14F6XaEhWN-W8yRIcA7IV8NZ4I90_DhjyGjv2pziWQ2H6MfEr4VqfYze6pjA5HkXF6DMJp2M4wqNoxpu4OPygxFu2ri',
  quote: 'O acompanhamento personalizado superou todas as minhas expectativas. Com a consultoria sob medida e os ajustes constantes, alcancei resultados que pareciam impossíveis em poucos meses de treino.',
  ctaText: 'Agende uma Consulta Gratuita',
  ctaHref: '#contact'
})
</script>

<template>
  <div class="bg-ep-black py-16 border-t border-gray-800">
    <div class="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <!-- Testimonial Avatar & Quote -->
      <div class="mb-12">
        <img
          :src="avatar"
          alt="Avatar do Depoimento"
          class="w-16 h-16 rounded-full mx-auto mb-4 object-cover border-2 border-ep-gold shadow-md"
        />
        <p class="text-gray-300 text-sm md:text-base italic leading-relaxed max-w-2xl mx-auto">
          "{{ quote }}"
        </p>
        <div class="flex justify-center space-x-2 mt-4">
          <span class="w-2 h-2 rounded-full bg-gray-600"></span>
          <span class="w-2 h-2 rounded-full bg-ep-gold"></span>
          <span class="w-2 h-2 rounded-full bg-gray-600"></span>
        </div>
      </div>

      <!-- CTA Button -->
      <div>
        <a
          :href="ctaHref"
          class="inline-block text-white text-xl font-bold hover:text-ep-gold transition-colors border-b-2 border-ep-gold pb-1 tracking-wide"
        >
          {{ ctaText }} &rarr;
        </a>
      </div>
    </div>
  </div>
</template>
