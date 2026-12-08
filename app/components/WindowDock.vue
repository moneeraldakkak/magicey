<script setup lang="ts">
import type { MinimizedWindow } from '~/composables/useWindowDock'
const windows = useState<MinimizedWindow[]>('minimized-windows', () => [])
const { locale, t } = useI18n()
</script>
<template>
  <div v-if="windows.length" class="window-dock" :aria-label="locale === 'ar' ? 'النوافذ المصغرة' : 'Minimized windows'">
    <div v-for="item in windows" :key="item.id" :data-dock-id="item.id" :aria-busy="item.busy" class="window-dock-item">
      <button class="window-dock-restore" :disabled="item.busy" :aria-label="(locale === 'ar' ? 'استعادة ' : 'Restore ') + item.title" @click="item.restore"><UIcon :name="item.icon" /><span>{{ item.title }}</span><UIcon name="i-lucide-maximize-2" /></button>
      <button class="window-dock-close" :aria-label="t('portfolio.close') + ': ' + item.title" @click="item.close"><UIcon name="i-lucide-x" /></button>
    </div>
  </div>
</template>
