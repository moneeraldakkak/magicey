<script setup lang="ts">
import PixelCard from './bits/PixelCard.vue'
defineProps<{ title: string; description: string; icon: string }>()
const reduced = useMotionPreference()
</script>
<template>
  <component :is="reduced ? 'div' : PixelCard" class="service-card" :colors="['#75AC95', '#7361AB', '#EBE7DB']" :intro="false" :no-focus="true" data-reveal>
    <UIcon :name="icon" class="service-icon" /><h3>{{ title }}</h3><p>{{ description }}</p>
  </component>
</template>
