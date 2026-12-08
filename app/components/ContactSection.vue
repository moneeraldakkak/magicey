<script setup lang="ts">

const { t } = useI18n()
const contact = useContactInfo()

const year = new Date().getFullYear()
</script>
<template>
  <div class="contact-footer"><SectionFibers variant="contact" />
    <section id="contact" class="contact section-wrap">
      <p class="eyebrow">{{ t('contact.eyebrow') }}</p><RevealHeading :text="t('contact.title')" /><p class="contact-description" data-reveal>{{ t('contact.description') }}</p>
      <div class="contact-action" data-reveal>
        <UButton :href="contact.whatsappUrl || undefined" :disabled="!contact.whatsappUrl" target="_blank" rel="noopener noreferrer" icon="i-lucide-message-circle" size="xl" class="primary-action">{{ t('contact.whatsapp') }}</UButton>
        <p v-if="!contact.whatsappUrl" class="contact-pending">{{ t('contact.soon') }}</p>
      </div>
    </section>
    <footer class="section-wrap"><div class="footer-columns">
      <div data-reveal><BrandLogo /><p class="footer-description">{{ t('footer.description') }}</p></div>
      <nav data-reveal :aria-label="t('footer.navigation')"><h3>{{ t('footer.navigation') }}</h3><a href="#about">{{ t('nav.about') }}</a><a href="#portfolio">{{ t('nav.portfolio') }}</a><a href="#contact">{{ t('nav.contact') }}</a></nav>
      <div data-reveal>
        <h3>{{ t('footer.touch') }}</h3>
        <a v-if="contact.whatsappUrl" :href="contact.whatsappUrl" target="_blank" rel="noopener noreferrer"><UIcon name="i-lucide-message-circle" />{{ t('contact.whatsapp') }}</a>
        <a v-if="contact.email" :href="`mailto:${contact.email}`" dir="ltr">{{ contact.email }}</a>
        <a v-if="contact.phone" :href="`tel:${contact.phone}`" dir="ltr">{{ contact.phone }}</a>
        <a v-for="social in contact.socials" :key="social.url" :href="social.url" target="_blank" rel="noopener noreferrer"><UIcon :name="social.icon" />{{ social.label }}</a>
        <p v-if="!contact.whatsappUrl && !contact.email && !contact.phone && !contact.socials.length">{{ t('contact.soon') }}</p>
      </div>
    </div><div class="copyright"><span>{{ t('footer.copyright', { year }) }}</span><span>{{ t('footer.tagline') }}</span></div></footer>
  </div>
</template>


