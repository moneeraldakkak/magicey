<script setup lang="ts">
import { site, type PortfolioVideo } from '~/config/site'
import { selectVideos } from '~/utils/portfolio'
const { t, locale } = useI18n()
const active = ref('featured')
const selected = ref<PortfolioVideo | null>(null)
const moreVideo = ref<PortfolioVideo | null>(null)
const moreOpen = ref(false)
const playerOpen = ref(false)
const collection = computed(() => selectVideos(active.value === 'featured' ? site.portfolio.featuredIds : site.portfolio.folders.find(f => f.id === active.value)?.videoIds ?? [], site.portfolio.videos))
const collectionLabel = computed(() => active.value === 'featured' ? t('portfolio.featured') : site.portfolio.folders.find(f => f.id === active.value)?.label[locale.value] ?? '')
let lastTrigger: HTMLElement | null = null
function play(video: PortfolioVideo) {
  lastTrigger = document.activeElement as HTMLElement
  selected.value = video
  playerOpen.value = true
}
function closePlayer() { selected.value = null; lastTrigger?.focus() }
watch(moreOpen, () => { moreVideo.value = null })
watch(active, () => { moreOpen.value = false; playerOpen.value = false })
</script>
<template>
  <section id="portfolio" class="portfolio section-pad"><div class="section-wrap">
    <p class="eyebrow">{{ t('portfolio.eyebrow') }}</p>
    <div class="portfolio-heading"><RevealHeading :text="t('portfolio.title')" /><p>{{ t('portfolio.intro') }}</p></div>
    <div class="folder-controls" role="group" :aria-label="t('portfolio.folders')">
      <UButton :variant="active === 'featured' ? 'solid' : 'outline'" :aria-pressed="active === 'featured'" icon="i-lucide-sparkles" @click="active = 'featured'">{{ t('portfolio.featured') }}</UButton>
      <UButton v-for="folder in site.portfolio.folders" :key="folder.id" :variant="active === folder.id ? 'solid' : 'outline'" :aria-pressed="active === folder.id" icon="i-lucide-folder" @click="active = folder.id">{{ folder.label[locale] }}</UButton>
    </div>
    <div aria-live="polite">
      <div v-if="site.portfolio.status === 'loading'" class="portfolio-empty"><UIcon name="i-lucide-loader-circle" class="animate-spin" /><p>{{ t('portfolio.loading') }}</p></div>
      <UEmpty v-else-if="site.portfolio.status === 'unavailable'" icon="i-lucide-cloud-off" :title="t('portfolio.unavailableTitle')" :description="t('portfolio.unavailable')" class="portfolio-empty" />
      <div v-else-if="!collection.length" class="portfolio-empty" data-reveal><div class="film-art" aria-hidden="true"><UIcon name="i-lucide-clapperboard" /><span class="film-spark">✦</span></div><UEmpty :title="t('portfolio.emptyTitle')" :description="t('portfolio.empty')" /></div>
      <div v-else class="video-grid"><VideoCard v-for="video in collection.slice(0, 6)" :key="video.id" :video="video" @select="play" /></div>
    </div>
    <UModal v-if="collection.length > 6" v-model:open="moreOpen" :title="moreVideo ? moreVideo.title[locale] : collectionLabel" :description="t('portfolio.windowDescription')" :close="{ label: t('portfolio.close') }" :ui="{ content: 'max-w-5xl', header: 'window-header', body: 'window-body' }">
      <UButton class="flex mx-auto mt-10" size="xl" variant="outline" icon="i-lucide-grid-2x2">{{ t('portfolio.more') }}</UButton>
      <template #body><template v-if="moreVideo"><UButton class="back-button" variant="ghost" icon="i-lucide-layout-grid" @click="moreVideo = null">{{ t('portfolio.back') }}</UButton><VideoPlayer :key="moreVideo.id" :video="moreVideo" /></template><div v-else class="video-grid"><VideoCard v-for="video in collection.slice(6)" :key="video.id" :video="video" @select="moreVideo = $event" /></div></template>
    </UModal>
    <UModal v-model:open="playerOpen" :title="selected?.title[locale]" :description="t('portfolio.videoDescription')" :close="{ label: t('portfolio.close') }" :ui="{ content: 'max-w-5xl' }" @after:leave="closePlayer"><template #body><VideoPlayer v-if="selected && playerOpen" :key="selected.id" :video="selected" /></template></UModal>
  </div></section>
</template>

