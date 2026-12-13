<script setup lang="ts">
import { computed } from 'vue'
import { useResumeContent } from '../i18n'
import type { CriterionId, NeedItem } from '../i18n/types'
import { contact } from '../data/resume'
import { setCriterion, setPersona, usePersona } from '../lib/persona'

const content = useResumeContent()
const { activePersona, activeCriterion } = usePersona()

const svgAttrs =
  'width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'
const criterionIcons: Record<CriterionId, string> = {
  economy: `<svg ${svgAttrs}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>`,
  it: `<svg ${svgAttrs}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>`,
}

const selected = computed(
  () => content.value.criteria.find((criterion) => criterion.id === activeCriterion.value) ?? null,
)

const mailHref = computed(() =>
  selected.value
    ? `mailto:${contact.email}?subject=${encodeURIComponent(selected.value.mailSubject)}`
    : '#',
)

function selectCriterion(id: CriterionId): void {
  if (activeCriterion.value === id) {
    setCriterion(null)
    setPersona(null)
    return
  }
  setCriterion(id)
  // Economy has one path; IT needs the sub-need choice below.
  if (id === 'economy') setPersona('economics')
}

function focusNeed(need: NeedItem): void {
  setPersona(activePersona.value === need.persona ? null : need.persona)
}

function clearAll(): void {
  setCriterion(null)
  setPersona(null)
}
</script>

<template>
  <section id="paths" class="persona-paths" v-reveal>
    <p class="section-eyebrow" aria-hidden="true">00</p>
    <h2 class="persona-title">{{ content.ui.criteriaHeading }}</h2>
    <p class="persona-lead">{{ content.ui.criteriaLead }}</p>

    <div v-if="!selected" class="criteria-grid" role="group" :aria-label="content.ui.criteriaHeading">
      <button
        v-for="criterion in content.criteria"
        :key="criterion.id"
        type="button"
        class="criterion-card"
        :class="[`criterion-card--${criterion.id}`, { active: activeCriterion === criterion.id }]"
        :aria-pressed="activeCriterion === criterion.id"
        @click="selectCriterion(criterion.id)"
      >
        <span class="criterion-icon" aria-hidden="true" v-html="criterionIcons[criterion.id]" />
        <span class="criterion-label">{{ criterion.label }}</span>
        <span class="criterion-camefor">{{ criterion.cameFor }}</span>
      </button>
    </div>

    <p v-if="!selected" class="criteria-hint">{{ content.ui.criteriaHint }}</p>

    <div
      v-else
      :key="selected.id"
      class="needs-panel"
      :class="[`needs-panel--${selected.id}`, { 'has-focus': activePersona !== null }]"
    >
      <article
        v-for="need in selected.needs"
        :key="need.short"
        class="need-row"
        :class="{ active: activePersona === need.persona }"
      >
        <div class="need-main">
          <h3 class="need-title">{{ need.need }}</h3>
          <p class="need-why">
            <span class="need-why-kicker">{{ content.ui.whyHim }}:</span>
            {{ need.why }}
          </p>
          <ul class="need-proof">
            <li v-for="proof in need.proof" :key="proof.text">
              <svg
                class="need-check"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2.5"
                stroke-linecap="round"
                stroke-linejoin="round"
                aria-hidden="true"
              >
                <path d="M20 6 9 17l-5-5" />
              </svg>
              <span>
                <a
                  v-if="proof.href"
                  :href="proof.href"
                  target="_blank"
                  rel="noopener noreferrer"
                  class="need-proof-link"
                  >{{ proof.text }}</a
                >
                <template v-else>{{ proof.text }}</template>
              </span>
            </li>
          </ul>
        </div>
        <button
          type="button"
          class="need-focus"
          :aria-pressed="activePersona === need.persona"
          :aria-label="content.ui.focusNeed"
          @click="focusNeed(need)"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10" /><line x1="22" x2="18" y1="12" y2="12" /><line x1="6" x2="2" y1="12" y2="12" /><line x1="12" x2="12" y1="6" y2="2" /><line x1="12" x2="12" y1="22" y2="18" /></svg>
        </button>
      </article>

      <div class="needs-panel-foot">
        <a class="persona-cta" :href="mailHref">{{ content.ui.contactMe }}</a>
        <button type="button" class="persona-reset" @click="clearAll">
          {{ content.ui.personaAll }}
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.persona-paths {
  margin-top: 0.5rem;
  margin-bottom: 1rem;
}

.persona-title {
  margin: 0 0 0.6rem;
  font-size: clamp(1.8rem, 3.4vw, 2.6rem);
  text-transform: uppercase;
  letter-spacing: -0.01em;
  text-wrap: balance;
  background: linear-gradient(90deg, var(--text) 55%, var(--accent));
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

html[dir='rtl'] .persona-title {
  text-transform: none;
}

.persona-lead {
  margin: 0 0 1.5rem;
  color: var(--text-muted);
  font-size: 1.05rem;
  max-width: 62ch;
  text-wrap: balance;
}

.criteria-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
}

.criterion-card {
  --card-accent: #38bdf8;
  --card-accent-dark: #7dd3fc;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.6rem;
  min-height: 44px;
  padding: 1.4rem 1.5rem;
  font: inherit;
  text-align: start;
  color: var(--text);
  background: var(--surface);
  border: 2px solid var(--border);
  border-top: 6px solid var(--card-accent);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  cursor: pointer;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease;
}

.criterion-card--economy {
  --card-accent: #f59e0b;
  --card-accent-dark: #fbbf24;
}

.criterion-card--it {
  --card-accent: #22c55e;
  --card-accent-dark: #4ade80;
}

.criterion-card:hover {
  transform: translate(-3px, -3px);
  border-color: var(--card-accent);
  box-shadow: 8px 8px 0 color-mix(in srgb, var(--card-accent) 35%, transparent);
}

.criterion-card.active {
  border-color: var(--card-accent);
  box-shadow: 8px 8px 0 color-mix(in srgb, var(--card-accent) 40%, transparent);
  transform: translate(-3px, -3px);
}

.criterion-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 6px;
  color: #0f172a;
  background: linear-gradient(135deg, var(--card-accent-dark), var(--card-accent));
  box-shadow: var(--shadow);
}

.criterion-label {
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 1.25rem;
  font-weight: 700;
}

.criterion-camefor {
  color: var(--text-muted);
  font-size: 0.98rem;
  line-height: 1.6;
}

.criteria-hint {
  margin: 1.25rem 0 0;
  color: var(--text-muted);
  font-weight: 600;
}

.needs-panel {
  --card-accent: #38bdf8;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-top: 1.5rem;
  animation: persona-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.needs-panel--economy {
  --card-accent: #f59e0b;
}

.needs-panel--it {
  --card-accent: #22c55e;
}

@keyframes persona-in {
  from {
    opacity: 0;
    transform: translateY(14px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.need-row {
  display: grid;
  grid-template-columns: 1.7fr 0.6fr;
  gap: 1rem;
  align-items: start;
  padding: 1rem 1.15rem;
  background: var(--surface);
  border: 2px solid var(--border);
  border-inline-start: 6px solid var(--card-accent);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease,
    opacity 0.4s ease,
    filter 0.4s ease;
}

.need-row.active {
  border-color: var(--card-accent);
  box-shadow: 8px 8px 0 color-mix(in srgb, var(--card-accent) 30%, transparent);
}

.needs-panel.has-focus .need-row:not(.active) {
  opacity: 0.55;
  filter: saturate(0.5);
}

.need-title {
  margin: 0 0 0.45rem;
  font-size: 1.05rem;
  line-height: 1.35;
  text-wrap: balance;
}

.need-why {
  margin: 0 0 0.7rem;
  color: var(--text-muted);
  font-size: 0.95rem;
  line-height: 1.55;
  max-width: 68ch;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.need-why-kicker {
  color: var(--card-accent);
  font-weight: 700;
}

.need-proof {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.need-proof li {
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
  line-height: 1.55;
  font-size: 0.95rem;
}

.need-check {
  flex-shrink: 0;
  margin-top: 0.22rem;
  color: var(--card-accent);
}

.need-proof-link {
  color: var(--accent-dark);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.need-proof-link:hover {
  color: var(--accent);
}

.need-focus {
  font: inherit;
  font-weight: 700;
  font-size: 0.9rem;
  min-height: 44px;
  min-width: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0.6rem 0.9rem;
  color: var(--text);
  background: transparent;
  border: 2px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease;
}

.need-focus:hover {
  border-color: var(--card-accent);
}

.need-focus[aria-pressed='true'] {
  background: var(--card-accent);
  border-color: var(--card-accent);
  color: #0f172a;
}

.needs-panel-foot {
  grid-column: 1 / -1;
  display: flex;
  flex-wrap: wrap;
  gap: 0.7rem;
  align-items: center;
}

@media (max-width: 860px) {
  .needs-panel {
    grid-template-columns: 1fr;
  }
}

.persona-cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font: inherit;
  font-weight: 700;
  font-size: 0.98rem;
  min-height: 48px;
  padding: 0.75rem 1.5rem;
  color: var(--on-accent);
  background: var(--accent);
  border: 2px solid var(--accent);
  border-radius: 8px;
  cursor: pointer;
  text-decoration: none;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.persona-cta:hover {
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-lift);
  color: var(--on-accent);
}

.persona-reset {
  font: inherit;
  font-weight: 600;
  font-size: 0.92rem;
  min-height: 44px;
  padding: 0.6rem 1.2rem;
  color: var(--text-muted);
  background: transparent;
  border: 2px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.persona-reset:hover {
  color: var(--accent-dark);
  border-color: var(--accent);
}

@media (max-width: 760px) {
  .need-row {
    grid-template-columns: 1fr;
  }
}
</style>
