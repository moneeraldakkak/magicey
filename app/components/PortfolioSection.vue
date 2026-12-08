<script setup lang="ts">
import { site, type PortfolioVideo } from '~/config/site'
import { selectVideos } from '~/utils/portfolio'
const { t, locale } = useI18n()
const active = ref('featured')
const selected = ref<PortfolioVideo | null>(null)
const playerOpen = ref(false)
const folders = computed(() => [
  { id: 'featured', label: t('portfolio.featured'), count: site.portfolio.featuredIds.length },
  ...site.portfolio.folders.map(folder => ({ id: folder.id, label: folder.label[locale.value], count: folder.videoIds.length }))
])
const collection = computed(() => selectVideos(active.value === 'featured' ? site.portfolio.featuredIds : site.portfolio.folders.find(folder => folder.id === active.value)?.videoIds ?? [], site.portfolio.videos))
const collectionLabel = computed(() => folders.value.find(folder => folder.id === active.value)?.label ?? '')
const copy = computed(() => locale.value === 'ar'
  ? { folders: 'المجلدات', videos: 'مقاطع الفيديو', count: 'فيديو', view: 'عرض القائمة' }
  : { folders: 'Folders', videos: 'Videos', count: 'videos', view: 'List view' })
let lastTrigger: HTMLElement | null = null
function play(video: PortfolioVideo) {
  lastTrigger = document.activeElement as HTMLElement
  selected.value = video
  playerOpen.value = true
}
function closePlayer() { selected.value = null; lastTrigger?.focus({ preventScroll: true }) }
</script>
<template>
  <section id="portfolio" class="portfolio section-pad" aria-labelledby="portfolio-title">
    <SectionFibers variant="portfolio" />
    <div class="section-wrap">
      <p class="eyebrow">{{ t('portfolio.eyebrow') }}</p>
      <div class="portfolio-heading">
        <RevealHeading id="portfolio-title" :text="t('portfolio.title')" />
        <p>{{ t('portfolio.intro') }}</p>
      </div>
      <div class="portfolio-browser" data-reveal>
        <header class="portfolio-browser-toolbar">
          <div class="portfolio-browser-lights" aria-hidden="true" dir="ltr"><span /><span /><span /></div>
          <div class="portfolio-browser-location"><UIcon name="i-lucide-folder-open" /><h2>{{ t('nav.portfolio') }}</h2><span aria-hidden="true">/</span><strong>{{ collectionLabel }}</strong></div>
          <UIcon name="i-lucide-list" class="portfolio-browser-view" :aria-label="copy.view" role="img" />
        </header>
        <div class="portfolio-browser-body">
          <aside class="portfolio-browser-sidebar">
            <p>{{ copy.folders }}</p>
            <nav class="portfolio-browser-folders" :aria-label="t('portfolio.folders')">
              <button v-for="folder in folders" :key="folder.id" :aria-pressed="active === folder.id" :class="{ selected: active === folder.id }" @click="active = folder.id">
                <UIcon :name="folder.id === 'featured' ? 'i-lucide-star' : 'i-lucide-folder'" /><span>{{ folder.label }}</span><small>{{ folder.count }}</small>
              </button>
            </nav>
          </aside>
          <div class="portfolio-browser-main">
            <div class="portfolio-browser-list-heading"><span>{{ copy.videos }}</span><span aria-live="polite">{{ collection.length }} {{ copy.count }}</span></div>
            <div class="portfolio-browser-files" :aria-label="collectionLabel" tabindex="0">
              <p v-if="site.portfolio.status === 'loading'" class="portfolio-browser-empty" role="status">{{ t('portfolio.loading') }}</p>
              <p v-else-if="site.portfolio.status === 'unavailable'" class="portfolio-browser-empty" role="status">{{ t('portfolio.unavailable') }}</p>
              <p v-else-if="!collection.length" class="portfolio-browser-empty" role="status">{{ t('portfolio.empty') }}</p>
              <ul v-else :key="active" class="portfolio-file-list">
                <li v-for="video in collection" :key="video.id">
                  <button class="portfolio-file" :aria-label="t('portfolio.play', { title: video.title[locale] })" @click="play(video)">
                    <span class="portfolio-file-cover"><img :src="video.poster" alt="" width="64" height="52" loading="lazy" referrerpolicy="no-referrer" /></span>
                    <span class="portfolio-file-info"><strong>{{ video.title[locale] }}</strong><span>{{ video.category[locale] }}</span></span>
                    <span class="portfolio-file-play" aria-hidden="true"><UIcon name="i-lucide-play" /></span>
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
        <footer class="portfolio-browser-status"><span>{{ t('nav.portfolio') }} / {{ collectionLabel }}</span><span>{{ collection.length }} {{ copy.count }}</span></footer>
      </div>
    </div>
    <VideoWindow v-model:open="playerOpen" :video="selected" @update:open="value => { if (!value) closePlayer() }" />
  </section>
</template>

