<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { useResumeContent } from '../i18n'

const content = useResumeContent()
</script>

<template>
  <SectionShell id="about" index="01" :title="content.ui.about">
    <p class="about-text">{{ content.profile.summary }}</p>
  </SectionShell>
</template>

<style scoped>
.about-text {
  margin: 0;
  font-size: 1.14rem;
  line-height: 1.75;
  max-width: 76ch;
}
</style>
