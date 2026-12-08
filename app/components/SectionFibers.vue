<script setup lang="ts">
import GhostFibers from './bits/GhostFibers.vue'
const { variant = 'hero' } = defineProps<{ variant?: 'hero' | 'about' | 'portfolio' | 'contact' }>()
const reduced = useMotionPreference()
const root = ref<HTMLElement | null>(null)
const visible = ref(false)
const arrangements = {
  hero: { rotation: 18, scale: 1, spread: 1, volume: 0.7 },
  about: { rotation: -42, scale: 0.85, spread: 0.65, volume: 0.55 },
  portfolio: { rotation: 76, scale: 1.15, spread: 0.55, volume: 0.8 },
  contact: { rotation: -18, scale: 0.9, spread: 1.2, volume: 0.5 }
}
const arrangement = computed(() => arrangements[variant])
let observer: IntersectionObserver | undefined
onMounted(() => {
  observer = new IntersectionObserver(entries => { visible.value = entries.some(entry => entry.isIntersecting) }, { rootMargin: '100px' })
  if (root.value) observer.observe(root.value)
})
onBeforeUnmount(() => observer?.disconnect())
</script>
<template>
  <div ref="root" :class="['section-fibers', `section-fibers--${variant}`]" aria-hidden="true">
    <div class="section-fibers-canvas"><ClientOnly><GhostFibers v-if="!reduced" v-bind="arrangement" glow-color="#75AC95" line-color="#75AC95" secondary-color="#7361AB" :brightness="1" :speed="0.4" :paused="!visible" :mouse-interaction="true" :pulse-on-click="true" :intro="false" :dpr="1.5" /></ClientOnly></div>
  </div>
</template>
