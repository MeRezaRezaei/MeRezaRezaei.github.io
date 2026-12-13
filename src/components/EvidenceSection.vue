<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { useResumeContent } from '../i18n'
import type { EvidenceItem, PersonaId } from '../i18n/types'
import { usePersona } from '../lib/persona'

const content = useResumeContent()
const { activePersona } = usePersona()

function personaLabel(id: PersonaId): string {
  if (id === 'economics') return content.value.ui.tagEconomics
  if (id === 'development') return content.value.ui.tagDevelopment
  return content.value.ui.tagDevops
}

function isDimmed(item: EvidenceItem): boolean {
  return activePersona.value !== null && !item.tags.includes(activePersona.value)
}
</script>

<template>
  <SectionShell id="evidence" :title="content.ui.evidence">
    <div class="evidence-grid">
      <article
        v-for="(item, index) in content.evidenceItems"
        :key="item.title"
        class="card evidence-card"
        :class="{ 'evidence-card--dimmed': isDimmed(item) }"
        v-reveal="Math.min(index * 60, 300)"
      >
        <div class="evidence-tags">
          <span v-for="tag in item.tags" :key="tag" class="evidence-tag">{{ personaLabel(tag) }}</span>
        </div>
        <h3 class="card-title">{{ item.title }}</h3>
        <p class="evidence-description">{{ item.description }}</p>
        <a
          v-if="item.href"
          class="evidence-verify"
          :href="item.href"
          target="_blank"
          rel="noopener noreferrer"
        >
          {{ content.ui.verifyLabel }}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="M7 7h10v10" />
            <path d="M7 17 17 7" />
          </svg>
        </a>
      </article>
    </div>
  </SectionShell>
</template>

<style scoped>
.evidence-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1.25rem;
}

.evidence-grid .card {
  margin-bottom: 0;
}

.evidence-card {
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease,
    opacity 0.5s ease,
    filter 0.5s ease;
}

.evidence-card--dimmed {
  opacity: 0.45;
  filter: saturate(0.35);
}

.evidence-card {
  padding: 1.1rem 1.25rem;
}

.evidence-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin-bottom: 0.7rem;
}

.evidence-tag {
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 0.72rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--accent-dark);
  border: 2px solid var(--border);
  border-radius: 4px;
  padding: 0.12rem 0.55rem;
}

.evidence-description {
  margin: 0;
  color: var(--text-muted);
  font-size: 0.94rem;
  line-height: 1.55;
}

.evidence-verify {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin-top: 0.85rem;
  font-weight: 700;
  color: var(--accent-dark);
  text-decoration: none;
  border-bottom: 2px solid currentColor;
  padding-bottom: 1px;
}

.evidence-verify svg {
  transition: transform 0.2s ease;
}

.evidence-verify:hover {
  color: var(--accent);
}

.evidence-verify:hover svg {
  transform: translate(2px, -2px);
}

@media (max-width: 760px) {
  .evidence-grid {
    grid-template-columns: 1fr;
  }
}

@media print {
  .evidence-card--dimmed {
    opacity: 1 !important;
    filter: none !important;
  }
}
</style>
