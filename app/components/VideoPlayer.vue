<script setup lang="ts">
import type { PortfolioVideo } from '~/config/site'
import { driveEmbed } from '~/utils/portfolio'
const { video } = defineProps<{ video: PortfolioVideo }>()
const { t, locale } = useI18n()
const embed = computed(() => video.driveId ? driveEmbed(video.driveId) : '')
</script>
<template>
  <div class="drive-player">
    <div class="player"><iframe v-if="embed" :key="embed" :src="embed" :title="video.title[locale]" allow="autoplay; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin" /><p v-else role="status">{{ t('portfolio.playerError') }}</p></div>
  </div>
</template>

