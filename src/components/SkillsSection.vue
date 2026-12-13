<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { useResumeContent } from '../i18n'

const content = useResumeContent()
</script>

<template>
  <SectionShell id="skills" :title="content.ui.skills">
    <div class="skill-grid">
      <div
        v-for="(group, groupIndex) in content.skillGroups"
        :key="group.title"
        class="skill-group"
        v-reveal="groupIndex * 90"
      >
        <h3>{{ group.title }}</h3>
        <ul class="skill-list">
          <li v-for="skill in group.skills" :key="skill.name">
            <template v-if="skill.detail">
              <strong>{{ skill.name }}</strong>: {{ skill.detail }}
            </template>
            <template v-else>{{ skill.name }}</template>
          </li>
        </ul>
      </div>
    </div>
  </SectionShell>
</template>

<style scoped>
.skill-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.skill-group {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 1.25rem 1.5rem;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease,
    opacity 0.7s ease;
}

.skill-group:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.14);
}

.skill-group h3 {
  font-size: 1rem;
  color: var(--accent-dark);
  margin: 0 0 0.5rem;
}

.skill-list {
  margin: 0;
  padding-inline-start: 1.25rem;
}

.skill-list li {
  margin-bottom: 0.3rem;
  transition: color 0.2s ease, transform 0.2s ease;
}

.skill-list li:hover {
  color: var(--accent-dark);
  transform: translateX(3px);
}

:global(html[dir='rtl']) .skill-list li:hover {
  transform: translateX(-3px);
}
</style>
