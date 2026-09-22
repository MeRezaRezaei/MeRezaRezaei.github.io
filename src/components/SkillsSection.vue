<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { skillGroups } from '../data/resume'
</script>

<template>
  <SectionShell id="skills" title="Skills">
    <div class="skill-grid">
      <div v-for="group in skillGroups" :key="group.title" class="skill-group">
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

.skill-group h3 {
  font-size: 1rem;
  color: var(--accent-dark);
  margin: 0 0 0.5rem;
}

.skill-list {
  margin: 0;
  padding-left: 1.25rem;
}

.skill-list li {
  margin-bottom: 0.3rem;
}
</style>