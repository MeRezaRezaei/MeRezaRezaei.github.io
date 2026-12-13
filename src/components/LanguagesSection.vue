<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { useResumeContent } from '../i18n'

const content = useResumeContent()
</script>

<template>
  <SectionShell id="languages" index="09" :title="content.ui.languages" :question="content.ui.qLanguages">
    <ul class="language-list">
      <li v-for="language in content.languages" :key="language">{{ language }}</li>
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
  border: 2px solid var(--border);
  border-radius: 6px;
  padding: 0.55rem 1.4rem;
  font-size: 1.02rem;
  font-weight: 600;
  transition: transform 0.2s ease, border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}

.language-list li:hover {
  transform: translateY(-2px);
  border-color: var(--accent);
  color: var(--accent-dark);
}
</style>
