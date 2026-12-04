<script setup lang="ts">
const { locale, t } = useI18n()
useHead(() => ({ htmlAttrs: { lang: locale.value, dir: locale.value === 'ar' ? 'rtl' : 'ltr' } }))
useSeoMeta({ title: () => t('meta.title'), description: () => t('meta.description') })
</script>
<template><UApp><NuxtLayout><NuxtPage /></NuxtLayout></UApp></template>
