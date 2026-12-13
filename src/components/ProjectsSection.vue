<script setup lang="ts">
import { computed } from 'vue'
import SectionShell from './SectionShell.vue'
import {
  formatDateLocalized,
  live,
  type LiveGithubEntry,
  type Project,
} from '../data/resume'
import { useLocale, useResumeContent } from '../i18n'

const content = useResumeContent()
const { locale } = useLocale()

function githubRepoName(project: Project): string | null {
  const githubLink = (project.links ?? []).find((link) => link.url.includes('github.com/'))
  if (!githubLink) return null
  const match = githubLink.url.match(/github\.com\/([^/]+)\/([^/?]+)/)
  return match ? match[2] : null
}

function formatDateField(iso: string): string {
  return formatDateLocalized(iso, locale.value) ?? iso
}

const projectEntries = computed(() =>
  content.value.projects.map((project) => {
    const name = githubRepoName(project)
    const githubLive: LiveGithubEntry | undefined = name ? live.githubFor(name) : undefined
    return { project, githubLive }
  }),
)
</script>

<template>
  <SectionShell id="projects" index="03" :title="content.ui.projects" :question="content.ui.qProjects">
    <div class="projects-grid">
    <article
      v-for="({ project, githubLive }, index) in projectEntries"
      :key="project.title"
      class="card project-card"
      v-reveal="Math.min(index * 70, 350)"
      v-tilt
      v-spotlight
    >
      <span class="project-index" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
      <div class="card-heading">
        <h3 class="card-title">{{ project.title }}</h3>
        <div v-if="githubLive" class="live-badges">
          <span v-if="githubLive.language" class="live-badge live-badge-language">{{ githubLive.language }}</span>
          <span v-if="githubLive.stars > 0" class="live-badge live-badge-stars">{{ githubLive.stars }} ★</span>
          <span v-if="githubLive.updatedAt" class="live-badge live-badge-updated">{{ content.ui.updated }} {{ formatDateField(githubLive.updatedAt) }}</span>
        </div>
      </div>
      <p class="project-summary">{{ project.summary }}</p>

      <div v-if="project.links && project.links.length" class="project-links">
        <a
          v-for="link in project.links"
          :key="link.url"
          :href="link.url"
          target="_blank"
          rel="noopener noreferrer"
        >{{ link.label }}</a>
      </div>
      <div v-else-if="project.links && project.links.length === 0" class="project-links project-private">
        {{ content.ui.private }}
      </div>

      <ul v-if="project.highlights && project.highlights.length" class="highlight-list">
        <li v-for="highlight in project.highlights" :key="highlight.url">
          <a :href="highlight.url" target="_blank" rel="noopener noreferrer">
            <strong>{{ highlight.title }}</strong>
          </a>
          <br>
          <small>{{ highlight.description }}</small>
        </li>
      </ul>

      <ul v-if="project.skills.length" class="chip-list">
        <li v-for="skill in project.skills" :key="skill" class="chip">{{ skill }}</li>
      </ul>
    </article>
    </div>
  </SectionShell>
</template>

<style scoped>
.projects-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}

.projects-grid .card {
  margin-bottom: 0;
}

.project-card {
  position: relative;
}

.project-card:first-child {
  grid-column: 1 / -1;
  padding: 1.75rem;
}

.project-card:first-child .card-title {
  font-size: 1.4rem;
}

@media (min-width: 900px) {
  .project-card:first-child .highlight-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.4rem 1.75rem;
  }
}

.project-index {
  position: absolute;
  top: 0.85rem;
  inset-inline-end: 1.3rem;
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 2.6rem;
  font-weight: 700;
  line-height: 1;
  color: var(--accent);
  opacity: 0.14;
  pointer-events: none;
}

@media (max-width: 760px) {
  .projects-grid {
    grid-template-columns: 1fr;
  }
}

.project-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(
    340px circle at var(--mx, 50%) var(--my, 50%),
    color-mix(in srgb, var(--accent) 16%, transparent),
    transparent 65%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.project-card:hover::before {
  opacity: 1;
}

.card-heading {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.live-badges {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-inline-start: auto;
}

.live-badge {
  background: var(--chip-bg);
  border: 1px solid var(--border);
  color: var(--text-muted);
  border-radius: 999px;
  font-size: 0.72rem;
  line-height: 1.4;
  padding: 0.1rem 0.55rem;
}

.live-badge-stars {
  color: var(--accent-dark);
}

.project-summary {
  margin: 0;
}

.project-links {
  margin: 0.5rem 0 0;
}

.project-links a {
  margin-inline-end: 1rem;
}

.highlight-list {
  margin: 0.75rem 0 0;
  padding-inline-start: 1.25rem;
}

.highlight-list li {
  margin-bottom: 0.5rem;
}
</style>
