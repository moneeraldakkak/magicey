<script setup lang="ts">
import GhostFibers from './bits/GhostFibers.vue'
const reduced = useMotionPreference()
const fiberRotation = ref(18)
let frame = 0
let current = 0
let target = 0
function paint() {
  current += (target - current) * 0.08
  fiberRotation.value = 18 + current * 24
  if (Math.abs(target - current) > 0.0001) frame = requestAnimationFrame(paint)
  else frame = 0
}
function onScroll() {
  if (reduced.value) return
  target = window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
  if (!frame) frame = requestAnimationFrame(paint)
}
watch(reduced, value => {
  if (value) {
    cancelAnimationFrame(frame)
    frame = 0
    fiberRotation.value = 18
  } else onScroll()
})
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  onScroll()
})
onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
})
</script>
<template>
  <div class="page-fibers" aria-hidden="true"><div class="page-fibers-layer"><ClientOnly><GhostFibers v-if="!reduced" glow-color="#75AC95" line-color="#75AC95" secondary-color="#7361AB" :brightness="1" :rotation="fiberRotation" :speed="0.4" :mouse-interaction="true" :pulse-on-click="true" :intro="false" :dpr="1.5" /></ClientOnly></div><div class="page-fibers-shade" /></div>
</template>




