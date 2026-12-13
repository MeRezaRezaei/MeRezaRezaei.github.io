<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { useResumeContent } from '../i18n'

const content = useResumeContent()
</script>

<template>
  <SectionShell id="languages" :title="content.ui.languages">
    <ul class="language-list">
      <li v-for="language in content.languages" :key="language">{{ language }}</li>
    </ul>
  </SectionShell>
</template>

<style scoped>
/* Scene-filling layout: vertically centered in its fixed stage. */
.section {
  /* Leave room for the contact footer sharing this scene. */
  min-height: calc(100% - 6.5rem);
  display: flex;
  flex-direction: column;
  justify-content: center;
}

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
  border: 2px solid var(--border);
  border-radius: 6px;
  padding: 0.8rem 1.9rem;
  font-size: 1.25rem;
  font-weight: 600;
  transition: transform 0.2s ease, border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.language-list li:hover {
  transform: translateY(-2px);
  border-color: var(--accent);
  color: var(--accent-dark);
}
</style>
