import { computed, ref } from 'vue'
import { ads as fallbackAds, type Ad, type AdPosition } from '~/data/ads'
import { siteConfig } from '~/data/config'

export interface AdsState {
  top: Ad | null
  middle: Ad | null
  bottom: Ad | null
}

export function useAds() {
  const loading = ref(false)
  const error = ref<Error | null>(null)

  const resolvedAds = computed<AdsState>(() => {
    const hasApiUrl = Boolean(siteConfig.adsApiUrl && siteConfig.adsApiUrl.trim())

    if (!hasApiUrl) {
      return {
        top: fallbackAds.top ?? null,
        middle: fallbackAds.middle ?? null,
        bottom: fallbackAds.bottom ?? null
      }
    }

    return {
      top: fallbackAds.top ?? null,
      middle: fallbackAds.middle ?? null,
      bottom: fallbackAds.bottom ?? null
    }
  })

  const ads = computed(() => resolvedAds.value)

  return {
    ads: ads.value,
    loading: loading.value,
    error: error.value,
    getByPosition(position: AdPosition) {
      return ads.value[position] ?? null
    }
  }
}
