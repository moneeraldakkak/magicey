<script setup lang="ts">
import ScrollReveal from './bits/ScrollReveal.vue'
defineProps<{ text: string; intro?: boolean }>()
</script>
<template><ScrollReveal :key="text" :tag="intro ? 'p' : 'h2'" mode="enter" :enable-blur="false" :base-opacity="0.6" :base-rotation="0" :container-class-name="intro ? 'intro-reveal' : 'heading-reveal'">{{ text }}</ScrollReveal></template>
