<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { profile } from '../data/resume'
</script>

<template>
  <SectionShell id="about" title="About Me">
    <p class="about-text">{{ profile.summary }}</p>
  </SectionShell>
</template>

<style scoped>
.about-text {
  margin: 0;
}
</style>