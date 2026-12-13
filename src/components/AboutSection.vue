<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { useResumeContent } from '../i18n'

const content = useResumeContent()
</script>

<template>
  <SectionShell id="about" index="01" :title="content.ui.about" :question="content.ui.qAbout">
    <p class="about-text">{{ content.profile.summary }}</p>
    <h3 class="situation-title">{{ content.ui.situationFactsTitle }}</h3>
    <dl class="situation-grid">
      <div v-for="fact in content.situationFacts" :key="fact.label" class="situation-fact">
        <dt>{{ fact.label }}</dt>
        <dd>{{ fact.value }}</dd>
      </div>
    </dl>
  </SectionShell>
</template>

<style scoped>
.about-text {
  margin: 0;
  font-size: 1.14rem;
  line-height: 1.75;
  max-width: 76ch;
}

.situation-title {
  margin: 1.75rem 0 0.9rem;
  font-size: 1rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--accent-dark);
}

html[dir='rtl'] .situation-title {
  text-transform: none;
}

.situation-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
  margin: 0;
}

.situation-fact {
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: var(--radius);
  padding: 0.95rem 1.15rem;
  box-shadow: var(--shadow);
  transition:
    transform 0.22s ease,
    border-color 0.22s ease,
    box-shadow 0.22s ease;
}

.situation-fact:hover {
  transform: translate(-3px, -3px);
  border-color: var(--accent);
  box-shadow: var(--shadow-lift);
}

.situation-fact dt {
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent-dark);
  margin-bottom: 0.35rem;
}

html[dir='rtl'] .situation-fact dt {
  text-transform: none;
  letter-spacing: 0.02em;
}

.situation-fact dd {
  margin: 0;
  line-height: 1.55;
}
</style>
