<script setup lang="ts">
import { computed, ref } from 'vue'
import { useResumeContent } from '../i18n'
import { contact } from '../data/resume'
import { setPersona, usePersona } from '../lib/persona'

const emit = defineEmits<{ back: []; resume: [] }>()

const content = useResumeContent()
const { activeCriterion, activePersona } = usePersona()

const criterion = computed(
  () => content.value.criteria.find((item) => item.id === activeCriterion.value) ?? null,
)

const openNeed = ref<number | null>(0)

const mailHref = computed(() =>
  criterion.value
    ? `mailto:${contact.email}?subject=${encodeURIComponent(criterion.value.mailSubject)}`
    : '#',
)

function toggleNeed(index: number, persona: string): void {
  openNeed.value = openNeed.value === index ? null : index
  if (openNeed.value === index) {
    setPersona(persona as 'economics' | 'development' | 'devops')
  }
}
</script>

<template>
  <div v-if="criterion" class="world-view" :class="`world-view--${criterion.id}`">
    <div class="world-head">
      <button type="button" class="world-back" @click="emit('back')">
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
          class="world-back-icon"
        >
          <path d="M19 12H5" />
          <path d="m12 19-7-7 7-7" />
        </svg>
        {{ content.ui.backToWorlds }}
      </button>
      <div class="world-head-main">
        <h1 class="world-title">{{ criterion.label }}</h1>
        <p class="world-camefor">{{ criterion.cameFor }}</p>
      </div>
      <button type="button" class="world-resume" @click="emit('resume')">
        {{ content.ui.fullResume }}
      </button>
    </div>

    <div class="world-needs">
      <article
        v-for="(need, index) in criterion.needs"
        :key="need.short"
        class="world-need"
        :class="{ open: openNeed === index, active: activePersona === need.persona && openNeed === index }"
      >
        <button
          type="button"
          class="need-tile"
          :aria-expanded="openNeed === index"
          @click="toggleNeed(index, need.persona)"
        >
          <span class="need-tile-main">
            <span class="need-tile-title">{{ need.need }}</span>
            <span class="need-tile-short">{{ need.short }}</span>
          </span>
          <svg
            class="need-chevron"
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            aria-hidden="true"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
        <div v-if="openNeed === index" class="need-detail">
          <p class="need-detail-why">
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
          <a class="need-mail" :href="mailHref">{{ content.ui.contactMe }}</a>
        </div>
      </article>
    </div>
  </div>
</template>

<style scoped>
.world-view {
  --card-accent: #38bdf8;
  --card-accent-dark: #7dd3fc;
  animation: world-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) both;
}

.world-view--economy {
  --card-accent: #f59e0b;
  --card-accent-dark: #fbbf24;
}

.world-view--it {
  --card-accent: #22c55e;
  --card-accent-dark: #4ade80;
}

@keyframes world-in {
  from {
    opacity: 0;
    transform: translateY(18px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.world-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 1rem 2rem;
  flex-wrap: wrap;
  margin: 0 -1.25rem 2rem;
  padding: 2.2rem 1.25rem 1.8rem;
  background:
    linear-gradient(rgba(148, 163, 184, 0.1) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.1) 1px, transparent 1px),
    color-mix(in srgb, var(--card-accent) 16%, #0f172a);
  background-size:
    44px 44px,
    44px 44px,
    auto;
  border-bottom: 3px solid var(--card-accent);
  color: #f8fafc;
}

.world-back,
.world-resume {
  font: inherit;
  font-weight: 700;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.15rem;
  border-radius: 8px;
  cursor: pointer;
  transition:
    transform 0.2s ease,
    background-color 0.2s ease,
    border-color 0.2s ease;
}

.world-back {
  color: #f8fafc;
  background: transparent;
  border: 2px solid #475569;
}

.world-back:hover {
  border-color: var(--card-accent);
  transform: translateY(-1px);
}

.world-back-icon {
  transform: scaleX(1);
}

:global(html[dir='rtl'] .world-back-icon) {
  transform: scaleX(-1);
}

.world-resume {
  margin-inline-start: auto;
  color: #0f172a;
  background: var(--card-accent);
  border: 2px solid var(--card-accent);
}

.world-resume:hover {
  background: var(--card-accent-dark);
  transform: translate(-2px, -2px);
}

.world-head-main {
  flex: 1 1 320px;
  min-width: 0;
}

.world-title {
  margin: 0 0 0.5rem;
  font-size: clamp(1.9rem, 4vw, 3rem);
  line-height: 1.12;
}

.world-camefor {
  margin: 0;
  max-width: 52ch;
  color: #cbd5e1;
  font-size: 1.05rem;
  line-height: 1.6;
  text-wrap: balance;
}

.world-needs {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  padding-bottom: 2.5rem;
}

.world-need {
  background: var(--surface);
  border: 2px solid var(--border);
  border-inline-start: 6px solid var(--card-accent);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  transition:
    border-color 0.25s ease,
    box-shadow 0.25s ease;
}

.world-need.open {
  border-color: var(--card-accent);
  box-shadow: 8px 8px 0 color-mix(in srgb, var(--card-accent) 30%, transparent);
}

.need-tile {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: 100%;
  min-height: 64px;
  padding: 1.1rem 1.3rem;
  font: inherit;
  text-align: start;
  color: var(--text);
  background: transparent;
  border: 0;
  cursor: pointer;
}

.need-tile-main {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
  min-width: 0;
}

.need-tile-title {
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: clamp(1.05rem, 2vw, 1.3rem);
  font-weight: 700;
  line-height: 1.4;
  text-wrap: balance;
}

.need-tile-short {
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--card-accent-dark);
}

.need-chevron {
  flex-shrink: 0;
  color: var(--card-accent);
  transition: transform 0.35s ease;
}

.world-need.open .need-chevron {
  transform: rotate(180deg);
}

.need-detail {
  padding: 0 1.3rem 1.3rem;
  animation: need-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes need-in {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.need-detail-why {
  margin: 0 0 0.9rem;
  color: var(--text-muted);
  line-height: 1.65;
  max-width: 72ch;
}

.need-why-kicker {
  color: var(--card-accent-dark);
  font-weight: 700;
}

.need-proof {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  list-style: none;
  margin: 0 0 1.1rem;
  padding: 0;
}

.need-proof li {
  display: flex;
  gap: 0.6rem;
  align-items: flex-start;
  line-height: 1.55;
  font-size: 0.97rem;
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

.need-mail {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
  min-height: 48px;
  padding: 0.7rem 1.4rem;
  color: #0f172a;
  background: var(--card-accent);
  border: 2px solid var(--card-accent);
  border-radius: 8px;
  text-decoration: none;
  transition:
    transform 0.2s ease,
    background-color 0.2s ease;
}

.need-mail:hover {
  background: var(--card-accent-dark);
  transform: translate(-2px, -2px);
  color: #0f172a;
}
</style>
