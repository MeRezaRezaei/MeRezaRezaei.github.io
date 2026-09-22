<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { languages } from '../data/resume'
</script>

<template>
  <SectionShell id="languages" title="Languages">
    <ul class="language-list">
      <li v-for="language in languages" :key="language">{{ language }}</li>
    </ul>
  </SectionShell>
</template>

<style scoped>
.language-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.language-list li {
  background: var(--chip-bg);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 0.25rem 0.9rem;
  font-size: 0.9rem;
}
</style>