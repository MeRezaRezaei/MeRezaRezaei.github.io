<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { useResumeContent } from '../i18n'

const content = useResumeContent()
</script>

<template>
  <SectionShell id="about" :title="content.ui.about">
    <p class="about-text">{{ content.profile.summary }}</p>
  </SectionShell>
</template>

<style scoped>
.about-text {
  margin: 0;
  font-size: 1.02rem;
}
</style>
