<script setup lang="ts">
import { computed } from 'vue'
import { useResumeContent } from '../i18n'
import type { PersonaId } from '../i18n/types'
import { contact } from '../data/resume'
import { scrollToId } from '../lib/scroll'
import { setPersona, usePersona } from '../lib/persona'

const content = useResumeContent()
const { activePersona } = usePersona()

const svgAttrs =
  'width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'
const personaIcons: Record<PersonaId, string> = {
  economics: `<svg ${svgAttrs}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>`,
  development: `<svg ${svgAttrs}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>`,
  devops: `<svg ${svgAttrs}><rect x="2" y="2" width="20" height="8" rx="2" /><rect x="2" y="14" width="20" height="8" rx="2" /><line x1="6" y1="6" x2="6.01" y2="6" /><line x1="6" y1="18" x2="6.01" y2="18" /></svg>`,
}

const selected = computed(
  () => content.value.personas.find((persona) => persona.id === activePersona.value) ?? null,
)

const mailHref = computed(() =>
  selected.value
    ? `mailto:${contact.email}?subject=${encodeURIComponent(selected.value.mailSubject)}`
    : '#',
)

function selectPersona(id: PersonaId): void {
  setPersona(activePersona.value === id ? null : id)
}
</script>

<template>
  <section id="paths" class="persona-paths" v-reveal>
    <p class="section-eyebrow" aria-hidden="true">00</p>
    <h2 class="persona-title">{{ content.ui.personaHeading }}</h2>
    <p class="persona-lead">{{ content.ui.personaLead }}</p>

    <div class="persona-grid" role="group" :aria-label="content.ui.personaHeading">
      <button
        v-for="persona in content.personas"
        :key="persona.id"
        type="button"
        class="persona-card"
        :class="{ active: activePersona === persona.id }"
        :aria-pressed="activePersona === persona.id"
        @click="selectPersona(persona.id)"
      >
        <span class="persona-icon" aria-hidden="true" v-html="personaIcons[persona.id]" />
        <span class="persona-label">{{ persona.label }}</span>
        <span class="persona-tagline">{{ persona.situation }}</span>
      </button>
    </div>

    <div v-if="selected" :key="selected.id" class="persona-panel">
      <div class="persona-panel-main">
        <h3 class="persona-panel-title">
          {{ content.ui.canDoForYou }} — {{ selected.label }}
        </h3>
        <p class="persona-situation">
          <span class="persona-situation-kicker">{{ content.ui.situationForYou }}:</span>
          {{ selected.situation }}
        </p>
        <h4 class="persona-evidence-title">{{ content.ui.evidenceHeading }}</h4>
        <ul class="persona-evidence">
          <li v-for="item in selected.evidence" :key="item.text">
            <svg
              class="offer-check"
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
                v-if="item.href"
                :href="item.href"
                target="_blank"
                rel="noopener noreferrer"
                class="evidence-link"
                >{{ item.text }}</a
              >
              <template v-else>{{ item.text }}</template>
            </span>
          </li>
        </ul>
      </div>
      <div class="persona-panel-side">
        <a class="persona-cta" :href="mailHref">{{ content.ui.contactMe }}</a>
        <button type="button" class="persona-ghost" @click="scrollToId(selected.ctaTarget)">
          {{ selected.ctaLabel }}
        </button>
        <button type="button" class="persona-reset" @click="setPersona(null)">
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

.persona-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
  gap: 1rem;
}

.persona-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.55rem;
  min-height: 44px;
  padding: 1.3rem 1.4rem;
  font: inherit;
  text-align: start;
  color: var(--text);
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  cursor: pointer;
  transition:
    transform 0.2s ease,
    border-color 0.2s ease,
    box-shadow 0.2s ease,
    background-color 0.2s ease;
}

.persona-card:hover {
  transform: translate(-3px, -3px);
  border-color: var(--accent);
  box-shadow: var(--shadow-lift);
}

.persona-card.active {
  border-color: var(--accent);
  background: color-mix(in srgb, var(--accent) 10%, var(--surface));
  box-shadow: var(--shadow-lift);
  transform: translate(-3px, -3px);
}

.persona-icon {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 6px;
  color: var(--on-accent);
  background: linear-gradient(135deg, var(--accent-dark), var(--accent));
  box-shadow: var(--shadow);
}

.persona-label {
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 1.2rem;
  font-weight: 700;
}

.persona-tagline {
  color: var(--text-muted);
  font-size: 0.95rem;
  line-height: 1.55;
}

.persona-panel {
  display: grid;
  grid-template-columns: 1.6fr 0.8fr;
  gap: 1.5rem;
  margin-top: 1.25rem;
  padding: 1.5rem 1.6rem;
  background: var(--surface);
  border: 2px solid var(--accent);
  border-radius: var(--radius);
  box-shadow: var(--shadow-lift);
  animation: persona-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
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

.persona-panel-title {
  margin: 0 0 0.7rem;
  font-size: 1.25rem;
}

.persona-situation {
  margin: 0 0 1.1rem;
  color: var(--text-muted);
  line-height: 1.6;
  max-width: 62ch;
}

.persona-situation-kicker {
  color: var(--accent-dark);
  font-weight: 700;
}

.persona-evidence-title {
  margin: 0 0 0.6rem;
  font-size: 0.82rem;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  color: var(--accent-dark);
}

html[dir='rtl'] .persona-evidence-title {
  letter-spacing: 0.03em;
}

.persona-evidence {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.persona-evidence li {
  display: flex;
  gap: 0.65rem;
  align-items: flex-start;
  line-height: 1.55;
}

.offer-check {
  flex-shrink: 0;
  margin-top: 0.22rem;
  color: var(--accent);
}

.evidence-link {
  color: var(--accent-dark);
  font-weight: 600;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.evidence-link:hover {
  color: var(--accent);
}

.persona-panel-side {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  justify-content: center;
  gap: 0.7rem;
}

.persona-cta {
  display: flex;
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

.persona-ghost,
.persona-reset {
  font: inherit;
  font-weight: 600;
  font-size: 0.92rem;
  min-height: 44px;
  padding: 0.6rem 1.2rem;
  background: transparent;
  border: 2px solid var(--border);
  border-radius: 8px;
  cursor: pointer;
  transition:
    color 0.2s ease,
    border-color 0.2s ease;
}

.persona-ghost {
  color: var(--text);
}

.persona-reset {
  color: var(--text-muted);
}

.persona-ghost:hover,
.persona-reset:hover {
  color: var(--accent-dark);
  border-color: var(--accent);
}

@media (max-width: 760px) {
  .persona-panel {
    grid-template-columns: 1fr;
  }
}
</style>
