<script setup lang="ts">
import { computed, onMounted, watch } from 'vue'
import type { Ad, AdPosition } from '~/data/ads'

const props = withDefaults(
  defineProps<{
    ad?: Ad | null
    position: AdPosition
  }>(),
  {
    ad: null
  }
)

const adUrl = computed(() => props.ad?.targetUrl || props.ad?.url || '#')

const seenImpressions = new WeakSet<Ad>()

function trackImpression(ad?: Ad | null): void {
  if (!ad || typeof window === 'undefined') {
    return
  }

  if (seenImpressions.has(ad)) {
    return
  }

  seenImpressions.add(ad)

  if (import.meta.env.DEV) {
    console.info(`[ads] impression tracked | position=${props.position} | id=${ad.id}`)
  }
}

function trackClick(ad?: Ad | null): void {
  if (import.meta.env.DEV) {
    console.info(`[ads] click tracked | position=${props.position} | id=${ad?.id ?? 'unknown'}`)
  }
}

function handleAdClick(event: MouseEvent): void {
  event.preventDefault()
  trackClick(props.ad)

  const target = adUrl.value

  if (!target || target === '#') {
    return
  }

  if (target.startsWith('http')) {
    window.open(target, '_blank', 'noopener,noreferrer')
    return
  }

  window.location.href = target
}

onMounted(() => {
  trackImpression(props.ad)
})

watch(
  () => props.ad,
  (nextAd) => {
    if (nextAd) {
      trackImpression(nextAd)
    }
  }
)
</script>

<template>
  <section v-if="ad" class="px-4 py-4 sm:px-6 lg:px-8">
    <div class="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-white/10 bg-[#171717] shadow-[0_18px_40px_rgba(0,0,0,0.25)]">
      <div class="flex min-h-[200px] flex-col sm:min-h-[220px] sm:flex-row">
        <div class="relative h-44 w-full min-h-[180px] overflow-hidden sm:h-auto sm:w-[42%]">
          <img :src="ad.image" :alt="ad.title" class="h-full w-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-r from-black/70 via-black/35 to-transparent" />
        </div>

        <div class="relative flex flex-1 flex-col justify-center p-4 sm:p-6">
          <slot name="top" />

          <span class="mb-3 inline-flex w-fit rounded-full border border-neon/40 bg-neon/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.22em] text-neon">
            {{ ad.label || 'Publicidade' }}
          </span>

          <p class="text-[10px] font-bold uppercase tracking-[0.22em] text-white/75">
            {{ ad.advertiser }}
          </p>

          <h3 class="mt-2 text-lg font-black uppercase leading-tight text-white sm:text-xl">
            {{ ad.title }}
          </h3>

          <p v-if="ad.description" class="mt-2 text-sm leading-6 text-gray-200">
            {{ ad.description }}
          </p>

          <slot name="middle" />

          <a
            :href="adUrl"
            @click="handleAdClick"
            class="mt-4 inline-flex w-fit items-center rounded-full bg-neon px-4 py-2 text-xs font-black uppercase text-black transition hover:bg-[#99cc00]"
          >
            Saiba mais
          </a>

          <slot name="bottom" />
        </div>
      </div>
    </div>
  </section>
</template>
