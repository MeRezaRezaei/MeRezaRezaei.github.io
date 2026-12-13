<script setup lang="ts">
import { ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Mousewheel } from 'swiper/modules'
import 'swiper/css'
import SectionShell from './SectionShell.vue'
import { useResumeContent } from '../i18n'
import type { EvidenceItem, PersonaId } from '../i18n/types'
import { usePersona } from '../lib/persona'
import type { SwiperLike } from '../lib/swiper-types'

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

// Proof artifacts are swiped vertically, one at a time — the same gesture
// grammar as Projects. The counter keeps position honest without scrolling.
const swiperRef = ref<SwiperLike | null>(null)
const activeEvidence = ref(0)

function onSwiper(swiper: SwiperLike): void {
  swiperRef.value = swiper
}

function onEvidenceChange(swiper: SwiperLike): void {
  activeEvidence.value = swiper.activeIndex
}

function prevEvidence(): void {
  swiperRef.value?.slidePrev()
}

function nextEvidence(): void {
  swiperRef.value?.slideNext()
}
</script>

<template>
  <SectionShell id="evidence" :title="content.ui.evidence">
    <div class="evidence-wrap">
      <Swiper
        direction="vertical"
        class="evidence-swiper"
        :slides-per-view="1"
        :space-between="14"
        :speed="620"
        :mousewheel="{ forceToAxis: false, releaseOnEdges: true }"
        :modules="[Mousewheel]"
        :observer="true"
        @swiper="onSwiper"
        @slide-change="onEvidenceChange"
      >
        <SwiperSlide
          v-for="item in content.evidenceItems"
          :key="item.title"
          class="evidence-slide"
        >
          <article class="card evidence-card" :class="{ 'evidence-card--dimmed': isDimmed(item) }">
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
        </SwiperSlide>
      </Swiper>
      <div class="evidence-controls">
        <button type="button" class="evidence-step" :aria-label="content.ui.slidePrev" @click="prevEvidence">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6" /></svg>
        </button>
        <span class="evidence-counter" aria-live="polite">{{ activeEvidence + 1 }} / {{ content.evidenceItems.length }}</span>
        <button type="button" class="evidence-step" :aria-label="content.ui.slideNext" @click="nextEvidence">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </button>
      </div>
    </div>
  </SectionShell>
</template>

<style scoped>
.evidence-wrap {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  align-items: stretch;
}

.evidence-swiper {
  height: clamp(430px, 62svh, 620px);
  width: 100%;
  min-width: 0;
}

.evidence-slide {
  height: 100%;
}

.evidence-card {
  height: 100%;
  margin: 0;
  padding: 1.4rem 1.6rem;
  display: flex;
  flex-direction: column;
  justify-content: center;
  overflow-y: auto;
  scrollbar-width: none;
  transition:
    transform 0.25s ease,
    box-shadow 0.25s ease,
    border-color 0.25s ease,
    opacity 0.5s ease,
    filter 0.5s ease;
}

.evidence-card::-webkit-scrollbar {
  display: none;
}

.evidence-card--dimmed {
  opacity: 0.45;
  filter: saturate(0.35);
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
  max-width: 62ch;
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
  align-self: flex-start;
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

.evidence-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
}

.evidence-step {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  color: var(--text);
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: 8px;
  box-shadow: var(--shadow);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;
}

.evidence-step:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.evidence-counter {
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-muted);
  min-width: 4.5ch;
  text-align: center;
}

@media (min-width: 761px) {
  .evidence-wrap {
    padding-inline-end: 3.25rem;
  }
}

@media (max-width: 640px) {
  .evidence-wrap {
    grid-template-columns: 1fr;
  }

  .evidence-controls {
    flex-direction: row;
  }
}

@media print {
  .evidence-card--dimmed {
    opacity: 1 !important;
    filter: none !important;
  }

  .evidence-controls {
    display: none !important;
  }
}
</style>
