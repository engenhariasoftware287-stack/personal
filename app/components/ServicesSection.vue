<script setup lang="ts">
import ServicesHero from './services/ServicesHero.vue'
import ProgramCard from './services/ProgramCard.vue'
import PricingCard from './services/PricingCard.vue'
import ConsultationCta from './services/ConsultationCta.vue'

const programs = [
  {
    icon: 'ondemand_video',
    title: 'Treinamento Online',
    features: [
      'Planos personalizados via app',
      'Suporte por chat 24/7',
      'Vídeos demonstrativos',
      'Análise de progresso mensal'
    ]
  },
  {
    icon: 'person_outline',
    title: 'Consultoria VIP',
    features: [
      'Sessões 1-a-1 (presencial ou vídeo)',
      'Plano nutricional integrado',
      'Acompanhamento diário exclusivo',
      'Ajustes ilimitados no programa'
    ]
  }
]

const pricingPlans = [
  {
    name: 'Mensal',
    price: '350',
    period: '/ mês',
    features: [
      'Treinamento Online',
      'Suporte Básico',
      'Acesso ao App'
    ],
    recommended: false,
    buttonText: 'Comprar Agora',
    buttonHref: '#'
  },
  {
    name: 'Trimestral',
    price: '900',
    period: '/ total',
    monthlyBreakdown: 'R$ 300/mês',
    features: [
      'Treinamento Online',
      'Consultoria Nutricional',
      'Suporte Prioritário',
      'Desconto na Loja'
    ],
    recommended: true,
    buttonText: 'Comprar Agora',
    buttonHref: '#'
  },
  {
    name: 'Semestral',
    price: '1500',
    period: '/ total',
    monthlyBreakdown: 'R$ 250/mês',
    features: [
      'Consultoria VIP Completa',
      'Sessões 1-a-1 Mensais',
      'Suporte Exclusivo 24/7',
      'Acesso a Workshops'
    ],
    recommended: false,
    buttonText: 'Comprar Agora',
    buttonHref: '#'
  }
]
</script>

<template>
  <!-- BEGIN: Services Section (#services) -->
  <section id="services" class="bg-ep-black text-ep-text-light">
    <!-- Hero Banner -->
    <ServicesHero />

    <!-- Programs Section -->
    <div class="py-20 border-b border-gray-800">
      <div class="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-white uppercase tracking-wide">
            Nossos Programas de Treinamento
          </h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24">
          <ProgramCard
            v-for="(program, index) in programs"
            :key="index"
            :icon="program.icon"
            :title="program.title"
            :features="program.features"
          />
        </div>
      </div>
    </div>

    <!-- Pricing Section -->
    <div class="bg-ep-dark-gray py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-16">
          <h2 class="text-3xl font-bold text-white uppercase tracking-wide">
            Planos de Investimento
          </h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-center max-w-5xl mx-auto">
          <PricingCard
            v-for="(plan, index) in pricingPlans"
            :key="index"
            :name="plan.name"
            :price="plan.price"
            :period="plan.period"
            :monthly-breakdown="plan.monthlyBreakdown"
            :features="plan.features"
            :recommended="plan.recommended"
            :button-text="plan.buttonText"
            :button-href="plan.buttonHref"
          />
        </div>
      </div>
    </div>

    <!-- Testimonial and Free Consultation CTA -->
    <ConsultationCta />
  </section>
  <!-- END: Services Section -->
</template>
