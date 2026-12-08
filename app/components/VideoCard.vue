<script setup lang="ts">
import TiltedCard from './bits/TiltedCard.vue'
import type { PortfolioVideo } from '~/config/site'
const { video } = defineProps<{ video: PortfolioVideo }>()
const emit = defineEmits<{ select: [video: PortfolioVideo] }>()
const { t, locale } = useI18n()
const reduced = useMotionPreference()
</script>
<template>
  <button class="video-card" :aria-label="t('portfolio.play', { title: video.title[locale] })" @click="emit('select', video)">
    <TiltedCard :image-src="video.poster" alt-text="" container-height="100%" image-height="100%" image-width="100%" :rotate-amplitude="reduced ? 0 : 6" :scale-on-hover="reduced ? 1 : 1.02" :intro="false" :gyroscope="false" :show-tooltip="false" :flip-on-click="false" :glare="reduced ? 0 : 0.15" :shadow="0" :radius="14">
            <span class="portfolio-card-overlay">
        <span class="portfolio-card-copy"><strong>{{ video.title[locale] }}</strong><span>{{ video.category[locale] }}</span></span>
        <span class="portfolio-card-play" aria-hidden="true"><UIcon name="i-lucide-play" /></span>
      </span>
    </TiltedCard>

  </button>
</template>

