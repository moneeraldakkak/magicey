<script setup lang="ts">
import DriftWall, { type DriftWallItem } from './bits/DriftWall.vue'
import type { PortfolioVideo } from '~/config/site'
const props = defineProps<{ videos: PortfolioVideo[] }>()
const emit = defineEmits<{ select: [video: PortfolioVideo] }>()
const { t, locale } = useI18n()
const reduced = useMotionPreference()
const container = ref<HTMLElement | null>(null)
const width = ref(1000)
const paused = ref(false)
const columns = computed(() => Math.max(2, Math.min(7, Math.floor(width.value / 220))))
const tileWidth = computed(() => Math.max(140, Math.min(240, width.value / columns.value - 18)))
const items = computed(() => props.videos.map(video => ({ id: video.id, image: video.poster, title: video.title[locale.value] })))
let observer: ResizeObserver | undefined
function select(item: DriftWallItem) {
  const video = props.videos.find(video => video.id === item.id)
  if (video) emit('select', video)
}
onMounted(() => {
  observer = new ResizeObserver(entries => { width.value = entries[0]?.contentRect.width ?? 1000 })
  if (container.value) observer.observe(container.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>
<template>
  <div ref="container" class="portfolio-wall-wrap">
    <div class="portfolio-wall">
      <ClientOnly>
        <DriftWall :items="items" :columns="columns" :tile-width="tileWidth" :tile-height="tileWidth * .95" :gap="16" :tilt="12" :turn="-10" :speed="22" :parallax="0.3" :pause-on-hover="true" :paused="paused" :fade="0.28" :dim="0.9" :lift="32" :radius="14" overlay-color="#1D1927" :aria-label="t('portfolio.folders')" @select="select">
          <template #default="{ item }">
            <span class="drift-video-caption"><strong>{{ item.title }}</strong><span class="drift-video-play" aria-hidden="true"><UIcon name="i-lucide-play" /></span></span>
          </template>
        </DriftWall>
        <template #fallback><div class="portfolio-wall-placeholder" /></template>
      </ClientOnly>
    </div>
    <div v-if="!reduced" class="portfolio-wall-controls"><UButton variant="ghost" color="neutral" :icon="paused ? 'i-lucide-play' : 'i-lucide-pause'" :aria-pressed="paused" @click="paused = !paused">{{ locale === 'ar' ? (paused ? 'تشغيل الحركة' : 'إيقاف الحركة') : (paused ? 'Resume motion' : 'Pause motion') }}</UButton></div>
  </div>
</template>
