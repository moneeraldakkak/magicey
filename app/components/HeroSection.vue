<script setup lang="ts">
import GhostFibers from './bits/GhostFibers.vue'
const { t } = useI18n()
const reduced = useMotionPreference()
</script>
<template>
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-background" aria-hidden="true"><ClientOnly><GhostFibers v-if="!reduced" glow-color="#75AC95" line-color="#75AC95" secondary-color="#7361AB" :brightness="0.8" :speed="0.4" :mouse-interaction="false" :intro="false" :dpr="1" /></ClientOnly></div>
    <div class="hero-content">
      <p class="eyebrow hero-eyebrow"><UIcon name="i-lucide-sparkles" />{{ t('hero.eyebrow') }}</p>
      <h1 id="hero-title"><span>{{ t('hero.line1') }}</span><em>{{ t('hero.line2') }}</em></h1>
      <p class="hero-description">{{ t('hero.description') }}</p>
      <div class="hero-actions"><UButton to="#contact" size="xl" class="primary-action">{{ t('hero.contact') }}</UButton><UButton to="#portfolio" size="xl" variant="outline" color="neutral" class="secondary-action" icon="i-lucide-play">{{ t('hero.portfolio') }}</UButton></div>
    </div>
    <div class="hero-bottom"><span>{{ t('hero.bottom') }}</span><a href="#about" :aria-label="t('hero.explore')"><UIcon name="i-lucide-mouse" /></a><span>{{ t('hero.disciplines') }}</span></div>
  </section>
</template>
