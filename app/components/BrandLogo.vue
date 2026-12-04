<script setup lang="ts">
import { site } from '~/config/site'
const { t } = useI18n()
defineProps<{ light?: boolean }>()
</script>
<template>
  <a href="#top" class="brand" :aria-label="t('nav.home')" dir="ltr">
    <img v-if="light ? site.logoPlum : site.logoIvory" :src="light ? site.logoPlum : site.logoIvory" alt="Magicey" width="150" height="42">
    <span v-else>magicey<span class="brand-period">.</span></span>
  </a>
</template>
