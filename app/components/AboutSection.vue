<script setup lang="ts">
import AboutHero from './about/AboutHero.vue'
import AboutAwards from './about/AboutAwards.vue'
import AboutJourney from './about/AboutJourney.vue'
import AboutCta from './about/AboutCta.vue'
</script>

<template>
  <!-- BEGIN: About Section (#about) -->
  <section id="about" class="bg-brand-darker text-white">
    <!-- Hero Banner for About -->
    <AboutHero />

    <!-- Main Content -->
    <main class="max-w-7xl mx-auto px-6 sm:px-8 py-20">
      <!-- Minha Jornada Section Grid -->
      <section class="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-12 items-start">
        <!-- Left Column: Certificates & Awards Image -->
        <div class="lg:col-span-4">
          <AboutAwards />
        </div>

        <!-- Right Column: Text & Large Training Image -->
        <div class="lg:col-span-8">
          <AboutJourney />
        </div>
      </section>

      <!-- Call To Action -->
      <AboutCta />
    </main>
  </section>
  <!-- END: About Section -->
</template>
