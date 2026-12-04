<script setup lang="ts">
import GridScan from './bits/GridScan.vue'
import { site } from '~/config/site'
const { t } = useI18n()
const reduced = useMotionPreference()
const year = new Date().getFullYear()
</script>
<template>
  <div class="contact-footer">
    <div class="contact-background" aria-hidden="true"><ClientOnly><GridScan v-if="!reduced" lines-color="#7361AB" scan-color="#75AC95" :enable-webcam="false" :enable-gyro="false" :interactive="false" :intro="false" :glow="0.25" :dpr="1" /></ClientOnly></div>
    <section id="contact" class="contact section-wrap">
      <p class="eyebrow">{{ t('contact.eyebrow') }}</p><RevealHeading :text="t('contact.title')" /><p class="contact-description" data-reveal>{{ t('contact.description') }}</p>
      <div class="contact-action" data-reveal><UButton :href="site.email ? `mailto:${site.email}` : undefined" :disabled="!site.email" icon="i-lucide-mail" size="xl" class="primary-action">{{ t('contact.email') }}</UButton><a v-if="site.email" :href="`mailto:${site.email}`" dir="ltr">{{ site.email }}</a><p v-else class="contact-pending">{{ t('contact.soon') }}</p></div>
    </section>
    <footer class="section-wrap"><div class="footer-columns">
      <div data-reveal><BrandLogo /><p class="footer-description">{{ t('footer.description') }}</p></div>
      <nav data-reveal :aria-label="t('footer.navigation')"><h3>{{ t('footer.navigation') }}</h3><a href="#about">{{ t('nav.about') }}</a><a href="#portfolio">{{ t('nav.portfolio') }}</a><a href="#contact">{{ t('nav.contact') }}</a></nav>
      <div data-reveal><h3>{{ t('footer.touch') }}</h3><a v-if="site.email" :href="`mailto:${site.email}`" dir="ltr">{{ site.email }}</a><p v-else>{{ t('contact.soon') }}</p><a v-if="site.phone" :href="`tel:${site.phone}`" dir="ltr">{{ site.phone }}</a><a v-for="social in site.socials" :key="social.url" :href="social.url" target="_blank" rel="noopener noreferrer"><UIcon :name="social.icon" />{{ social.label }}</a></div>
    </div><div class="copyright"><span>{{ t('footer.copyright', { year }) }}</span><span>{{ t('footer.tagline') }}</span></div></footer>
  </div>
</template>
