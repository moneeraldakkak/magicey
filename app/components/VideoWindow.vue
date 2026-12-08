<script setup lang="ts">
import type { PortfolioVideo } from '~/config/site'
import { DialogTitle, DialogDescription } from 'reka-ui'
const props = defineProps<{ video: PortfolioVideo | null }>()
const open = defineModel<boolean>('open', { default: false })
const { t, locale } = useI18n()

const fullscreen = ref(false)
const { bar, element, maximize } = useWindowMorph(fullscreen, open)
const { minimized, minimize } = useWindowDock(open, computed(() => props.video?.title[locale.value] ?? ''), 'i-lucide-film', element)
const { startDrag, startResize } = useWindowDrag(open, fullscreen)

const copy = computed(() => locale.value === 'ar' ? { minimize: 'تصغير', maximize: 'ملء الشاشة', restore: 'استعادة حجم النافذة' } : { minimize: 'Minimize', maximize: 'Enter fullscreen', restore: 'Restore window size' })
watch(open, value => { if (!value) fullscreen.value = false })
</script>
<template>
  <UModal v-model:open="open" :transition="true" :modal="false" :overlay="false" :dismissible="false" :fullscreen="fullscreen" :close="false" :title="video?.title[locale]" :description="t('portfolio.videoDescription')" :ui="{ content: (minimized ? 'window-minimized ' : '') + (fullscreen ? 'explorer-window explorer-fullscreen video-window' : 'explorer-window video-window video-window-floating'), overlay: 'mac-window-overlay', header: 'explorer-header', body: 'video-window-body', footer: 'window-resize-footer' }">
    <template #header><div ref="bar" class="mac-drag-bar" :class="{ maximized: fullscreen }" @pointerdown="startDrag">
      <DialogTitle class="sr-only">{{ video?.title[locale] }}</DialogTitle><DialogDescription class="sr-only">{{ t('portfolio.videoDescription') }}</DialogDescription>
      <div class="explorer-lights" dir="ltr">
        <button class="light-close" :aria-label="t('portfolio.close')" @click="open = false"><UIcon name="i-lucide-x" /></button>
        <button class="light-minimize" :aria-label="copy.minimize" @click="minimize"><UIcon name="i-lucide-minus" /></button>
        <button class="light-maximize" :aria-label="fullscreen ? copy.restore : copy.maximize" :aria-pressed="fullscreen" @click="maximize"><UIcon :name="fullscreen ? 'i-lucide-minimize-2' : 'i-lucide-maximize-2'" /></button>
      </div>
      <div class="explorer-toolbar"><UIcon name="i-lucide-film" /><strong>{{ video?.title[locale] }}</strong></div>
    </div></template>
    <template #body><VideoPlayer v-if="video && open" :key="video.id" :video="video" /></template>
    <template #footer><div v-if="!fullscreen" class="window-resize-handles"><span v-for="corner in ['n', 'e', 's', 'w', 'nw', 'ne', 'sw', 'se']" :key="corner" :class="['window-resize-handle', 'resize-' + corner]" aria-hidden="true" @pointerdown="startResize($event, corner)" /></div></template>
  </UModal>
</template>









