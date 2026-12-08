<script setup lang="ts">
const { t } = useI18n()
const services = [
  { key: 'ai', icon: 'i-lucide-sparkles' }, { key: 'editing', icon: 'i-lucide-clapperboard' },
  { key: 'branding', icon: 'i-lucide-fingerprint' }, { key: 'growth', icon: 'i-lucide-chart-no-axes-combined' },
  { key: 'design', icon: 'i-lucide-pen-tool' }, { key: 'web', icon: 'i-lucide-code-xml' }
]
</script>
<template>
  <section id="about" class="about section-pad"><SectionFibers variant="about" />
    <div class="section-wrap">
      <p class="eyebrow">{{ t('about.eyebrow') }}</p>
      <div class="about-intro"><RevealHeading :text="t('about.title')" /><RevealHeading :text="t('about.intro')" intro /></div>
      <div class="services-label"><h3>{{ t('about.services') }}</h3><span>{{ t('about.note') }}</span></div>
      <div class="services-grid"><ServiceCard v-for="service in services" :key="service.key" :title="t(`services.${service.key}.name`)" :description="t(`services.${service.key}.description`)" :icon="service.icon" /></div>
    </div>
  </section>
</template>

