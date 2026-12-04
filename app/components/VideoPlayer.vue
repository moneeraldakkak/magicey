<script setup lang="ts">
import type { PortfolioVideo } from '~/config/site'
import { driveEmbed } from '~/utils/portfolio'
const { video } = defineProps<{ video: PortfolioVideo }>()
const { t, locale } = useI18n()
const failed = ref(false)
const embed = computed(() => video.driveId ? driveEmbed(video.driveId) : '')
</script>
<template>
  <div class="player">
    <p v-if="failed || (!video.videoUrl && !embed)" role="status">{{ t('portfolio.playerError') }}</p>
    <video v-else-if="video.videoUrl" controls autoplay playsinline :poster="video.poster" :src="video.videoUrl" :aria-label="video.title[locale]" @error="failed = true" />
    <iframe v-else :src="embed" :title="video.title[locale]" allow="autoplay; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" @error="failed = true" />
  </div>
</template>
