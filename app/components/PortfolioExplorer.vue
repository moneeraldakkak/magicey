<script setup lang="ts">
import { site, type PortfolioVideo } from '~/config/site'
import { DialogTitle, DialogDescription } from 'reka-ui'
import { selectVideos } from '~/utils/portfolio'
const props = defineProps<{ initialFolder: string }>()
const open = defineModel<boolean>('open', { default: false })
const { t, locale } = useI18n()
const folder = ref(props.initialFolder)
const fullscreen = ref(false)
const { bar, element, maximize } = useWindowMorph(fullscreen, open)
const { startDrag, startResize } = useWindowDrag(open, fullscreen)

const playing = ref<PortfolioVideo | null>(null)
const playerOpen = ref(false)
const folders = computed(() => [{ id: 'featured', label: t('portfolio.featured') }, ...site.portfolio.folders.map(item => ({ id: item.id, label: item.label[locale.value] }))])
const label = computed(() => folders.value.find(item => item.id === folder.value)?.label ?? '')
const { minimized, minimize } = useWindowDock(open, label, 'i-lucide-folder', element)
const videos = computed(() => selectVideos(folder.value === 'featured' ? site.portfolio.featuredIds : site.portfolio.folders.find(item => item.id === folder.value)?.videoIds ?? [], site.portfolio.videos))
const copy = computed(() => locale.value === 'ar' ? { folders: 'المجلدات', minimize: 'تصغير', maximize: 'ملء الشاشة', restore: 'استعادة حجم النافذة', count: 'فيديو', home: 'الأعمال' } : { folders: 'Folders', minimize: 'Minimize', maximize: 'Enter fullscreen', restore: 'Restore window size', count: 'videos', home: 'Portfolio' })
watch(open, value => { if (value) { folder.value = props.initialFolder; playing.value = null; fullscreen.value = false } })
watch(folder, () => { playing.value = null; playerOpen.value = false })
watch(open, value => { if (!value) playerOpen.value = false })
</script>
<template>
  <UModal v-model:open="open" :transition="true" :modal="false" :overlay="false" :dismissible="false" :fullscreen="fullscreen" :title="label" :description="t('portfolio.windowDescription')" :close="false" :ui="{ content: (minimized ? 'window-minimized ' : '') + (fullscreen ? 'explorer-window explorer-fullscreen' : 'explorer-window explorer-floating'), overlay: 'mac-window-overlay', header: 'explorer-header', body: 'explorer-body', footer: 'window-resize-footer' }">
    <template #header><div ref="bar" class="mac-drag-bar" :class="{ maximized: fullscreen }" @pointerdown="startDrag"><DialogTitle class="sr-only">{{ label }}</DialogTitle><DialogDescription class="sr-only">{{ t('portfolio.windowDescription') }}</DialogDescription>
      <div class="explorer-lights" dir="ltr">
        <button class="light-close" :aria-label="t('portfolio.close')" :title="t('portfolio.close')" @click="open = false"><UIcon name="i-lucide-x" /></button>
        <button class="light-minimize" :aria-label="copy.minimize" :title="copy.minimize" @click="minimize"><UIcon name="i-lucide-minus" /></button>
        <button class="light-maximize" :aria-label="fullscreen ? copy.restore : copy.maximize" :title="fullscreen ? copy.restore : copy.maximize" :aria-pressed="fullscreen" @click="maximize"><UIcon :name="fullscreen ? 'i-lucide-minimize-2' : 'i-lucide-maximize-2'" /></button>
      </div>
      <div class="explorer-toolbar"><UButton :disabled="!playing" variant="ghost" color="neutral" icon="i-lucide-chevron-left" :aria-label="t('portfolio.back')" @click="playing = null" /><UIcon name="i-lucide-folder" /><strong>{{ label }}</strong><UIcon name="i-lucide-layout-grid" class="explorer-view-icon" /></div>
    </div></template>
    <template #body>
      <div class="explorer-layout" dir="ltr">
        <aside class="explorer-sidebar" :dir="locale === 'ar' ? 'rtl' : 'ltr'">
          <p>{{ copy.folders }}</p>
          <nav :aria-label="copy.folders"><button v-for="item in folders" :key="item.id" :class="{ selected: folder === item.id }" :aria-current="folder === item.id ? 'page' : undefined" @click="folder = item.id"><UIcon name="i-lucide-folder" /><span>{{ item.label }}</span></button></nav>
        </aside>
        <div class="explorer-main" :dir="locale === 'ar' ? 'rtl' : 'ltr'">
          <div class="explorer-files"><div class="video-grid explorer-grid"><VideoCard v-for="video in videos" :key="video.id" :video="video" @select="playing = $event; playerOpen = true" /></div></div>
          <div class="explorer-status"><span>{{ copy.home }} / {{ label }}</span><span>{{ videos.length }} {{ copy.count }}</span></div>
        </div>
      </div>
    </template>
    <template #footer><div v-if="!fullscreen" class="window-resize-handles"><span v-for="corner in ['n', 'e', 's', 'w', 'nw', 'ne', 'sw', 'se']" :key="corner" :class="['window-resize-handle', 'resize-' + corner]" aria-hidden="true" @pointerdown="startResize($event, corner)" /></div></template>
  </UModal>
  <VideoWindow v-model:open="playerOpen" :video="playing" />
</template>












