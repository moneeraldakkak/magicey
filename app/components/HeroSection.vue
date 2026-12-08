<script setup lang="ts">
const { t } = useI18n()
</script>
<template>
  <section class="hero" aria-labelledby="hero-title">
    <SectionFibers variant="hero" /><SiteNavbar />
    <div class="hero-content">
      <p class="eyebrow hero-eyebrow"><UIcon name="i-lucide-sparkles" />{{ t('hero.eyebrow') }}</p>
            <h1 id="hero-title"><span>{{ t('hero.line1') }}</span><em>{{ t('hero.line2') }}</em></h1>
      <p class="hero-description">{{ t('hero.description') }}</p>
      <div class="hero-actions"><UButton to="#contact" size="xl" class="primary-action">{{ t('hero.contact') }}</UButton><UButton to="#portfolio" size="xl" variant="outline" color="neutral" class="secondary-action" icon="i-lucide-play">{{ t('hero.portfolio') }}</UButton></div>
    </div>
    <div class="hero-bottom"><span>{{ t('hero.bottom') }}</span><a href="#about" :aria-label="t('hero.explore')"><UIcon name="i-lucide-mouse" /></a><span>{{ t('hero.disciplines') }}</span></div>
  </section>
</template>






