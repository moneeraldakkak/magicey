<script setup lang="ts">
const { locale, t } = useI18n()
const ready = useState('site-ready', () => false)
useHead(() => ({ htmlAttrs: { lang: locale.value, dir: locale.value === 'ar' ? 'rtl' : 'ltr' } }))
useSeoMeta({ title: () => t('meta.title'), description: () => t('meta.description') })
</script>
<template><UApp><BrandSplash /><div class="site-content" :class="{ 'is-ready': ready }" :inert="!ready"><NuxtLayout><NuxtPage /></NuxtLayout></div></UApp></template>

