<script setup lang="ts">
const { t, locale } = useI18n()
const localePath = useLocalePath()
</script>
<template>
  <header class="navbar">
    <div class="nav-inner">
      <BrandLogo />
      <nav class="nav-links" :aria-label="t('footer.navigation')">
        <a href="#about">{{ t('nav.about') }}</a><a href="#portfolio">{{ t('nav.portfolio') }}</a><a href="#contact">{{ t('nav.contact') }}</a>
      </nav>
      <div class="language-controls" :aria-label="t('nav.language')" role="group" dir="ltr">
        <UButton variant="ghost" color="neutral" :aria-current="locale === 'ar' ? 'page' : undefined" :class="{ active: locale === 'ar' }" lang="ar" aria-label="العربية" :to="localePath('index', 'ar')" external>AR</UButton>
        <span aria-hidden="true">/</span>
        <UButton variant="ghost" color="neutral" :aria-current="locale === 'en' ? 'page' : undefined" :class="{ active: locale === 'en' }" lang="en" aria-label="English" :to="localePath('index', 'en')" external>EN</UButton>
      </div>
    </div>
  </header>
</template>


