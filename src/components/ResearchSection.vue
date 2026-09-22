<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { research } from '../data/resume'
</script>

<template>
  <SectionShell id="research" title="Research and Publications">
    <article v-for="paper in research" :key="paper.title" class="card">
      <h3 class="card-title">{{ paper.title }}</h3>
      <p class="meta">{{ paper.period }}</p>
      <p class="research-description">{{ paper.description }}</p>
      <p class="research-repository">
        <strong>Repository:</strong> {{ paper.repository }}<br>
        <strong>DOI:</strong>
        <a :href="paper.doiUrl" target="_blank" rel="noopener noreferrer">{{ paper.doiUrl }}</a>
      </p>
    </article>
  </SectionShell>
</template>

<style scoped>
.research-description {
  margin: 0 0 0.5rem;
}

.research-repository {
  margin: 0;
}
</style>