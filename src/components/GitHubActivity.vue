<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { formatDateLocalized, liveReposForStrip } from '../data/resume'
import { useLocale, useResumeContent } from '../i18n'

const content = useResumeContent()
const { locale } = useLocale()

function updatedLabel(iso: string | null): string | null {
  if (!iso) return null
  const formatted = formatDateLocalized(iso, locale.value)
  return formatted ? `${content.value.ui.updated} ${formatted}` : null
}

const repos = liveReposForStrip()
</script>

<template>
  <SectionShell v-if="repos.length" id="github-activity" index="04" :title="content.ui.githubActivity" :question="content.ui.qGithub">
    <p class="gh-caption">{{ content.ui.fromLiveSources }}</p>
    <ul class="gh-list">
      <li v-for="repo in repos" :key="repo.name" class="gh-row">
        <a class="gh-name" :href="repo.htmlUrl" target="_blank" rel="noopener noreferrer">{{ repo.name }}</a>
        <span v-if="repo.language" class="gh-chip gh-chip-language">{{ repo.language }}</span>
        <span v-if="repo.stars > 0" class="gh-chip gh-chip-stars">★ {{ repo.stars }}</span>
        <span v-if="updatedLabel(repo.updatedAt)" class="gh-chip gh-chip-updated">{{ updatedLabel(repo.updatedAt) }}</span>
      </li>
    </ul>
    <p class="gh-more">
      <a href="https://github.com/MeRezaRezaei" target="_blank" rel="noopener noreferrer">{{ content.ui.moreOnGithub }}</a>
    </p>
  </SectionShell>
</template>

<style scoped>
.gh-caption {
  color: var(--text-muted);
  font-size: 0.9rem;
  margin: -0.5rem 0 0.9rem;
}

.gh-list {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 0.9rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.gh-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.4rem;
  padding: 0.95rem 1.1rem;
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  transition: transform 0.22s ease, border-color 0.22s ease, box-shadow 0.22s ease;
}

.gh-row:first-child {
  grid-column: 1 / -1;
}

.gh-row:hover {
  transform: translateY(-3px);
  border-color: var(--accent);
  box-shadow: var(--shadow-lift);
}

.gh-name {
  font-weight: 600;
}

.gh-chip {
  background: var(--chip-bg);
  border: 1px solid var(--border);
  color: var(--text-muted);
  border-radius: 999px;
  font-size: 0.72rem;
  line-height: 1.4;
  padding: 0.1rem 0.55rem;
}

.gh-chip-stars {
  color: var(--accent-dark);
}

.gh-chip-updated {
  margin-inline-start: auto;
}

.gh-more {
  margin: 0.75rem 0 0;
  font-size: 0.9rem;
}
</style>
