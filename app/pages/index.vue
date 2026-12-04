<script setup lang="ts">
const root = ref<HTMLElement | null>(null)
useSectionReveal(root)
</script>
<template><main id="main" ref="root"><HeroSection /><AboutSection /><PortfolioSection /><ContactSection /></main></template>
