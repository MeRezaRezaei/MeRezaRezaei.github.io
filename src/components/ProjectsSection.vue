<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { projects } from '../data/resume'
</script>

<template>
  <SectionShell id="projects" title="Projects & Initiatives">
    <article v-for="project in projects" :key="project.title" class="card">
      <h3 class="card-title">{{ project.title }}</h3>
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