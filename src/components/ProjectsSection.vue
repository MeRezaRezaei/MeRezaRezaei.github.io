<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { formatFetchedAt, live, projects, type LiveGithubEntry, type Project } from '../data/resume'

function githubRepoName(project: Project): string | null {
  const githubLink = (project.links ?? []).find((link) => link.url.includes('github.com/'))
  if (!githubLink) return null
  const match = githubLink.url.match(/github\.com\/([^/]+)\/([^/?]+)/)
  return match ? match[2] : null
}

function formatDateField(iso: string): string {
  return formatFetchedAt(iso) ?? iso
}

const projectEntries = projects.map((project) => {
  const name = githubRepoName(project)
  const githubLive: LiveGithubEntry | undefined = name ? live.githubFor(name) : undefined
  return { project, githubLive }
})
</script>

<template>
  <SectionShell id="projects" title="Projects & Initiatives">
    <article v-for="{ project, githubLive } in projectEntries" :key="project.title" class="card">
      <div class="card-heading">
        <h3 class="card-title">{{ project.title }}</h3>
        <div v-if="githubLive" class="live-badges">
          <span v-if="githubLive.language" class="live-badge live-badge-language">{{ githubLive.language }}</span>
          <span v-if="githubLive.stars > 0" class="live-badge live-badge-stars">{{ githubLive.stars }} ★</span>
          <span v-if="githubLive.updatedAt" class="live-badge live-badge-updated">Updated {{ formatDateField(githubLive.updatedAt) }}</span>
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
        Private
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
  </SectionShell>
</template>

<style scoped>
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
  margin-left: auto;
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
  margin-right: 1rem;
}

.highlight-list {
  margin: 0.75rem 0 0;
  padding-left: 1.25rem;
}

.highlight-list li {
  margin-bottom: 0.5rem;
}
</style>