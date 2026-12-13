<script setup lang="ts">
import { computed, ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Keyboard, Mousewheel } from 'swiper/modules'
import 'swiper/css'
import { useResumeContent } from '../i18n'
import { contact } from '../data/resume'
import { setPersona, usePersona } from '../lib/persona'
import type { SwiperLike } from '../lib/swiper-types'

const emit = defineEmits<{ back: []; resume: [] }>()

const content = useResumeContent()
const { activeCriterion } = usePersona()

const criterion = computed(
  () => content.value.criteria.find((item) => item.id === activeCriterion.value) ?? null,
)

const swiperRef = ref<SwiperLike | null>(null)
const activeNeedIndex = ref(0)

const mailHref = computed(() =>
  criterion.value
    ? `mailto:${contact.email}?subject=${encodeURIComponent(criterion.value.mailSubject)}`
    : '#',
)

function onSwiper(swiper: SwiperLike): void {
  swiperRef.value = swiper
}

function onNeedChange(swiper: SwiperLike): void {
  activeNeedIndex.value = swiper.activeIndex
  const need = criterion.value?.needs[swiper.activeIndex]
  if (need) setPersona(need.persona)
}

function prevNeed(): void {
  swiperRef.value?.slidePrev()
}

function nextNeed(): void {
  swiperRef.value?.slideNext()
}

// Edge gestures: swipe DOWN on the first need returns to the gateway;
// swipe UP on the last need opens the full resume. Mid-list swipes are
// owned by the vertical Swiper itself.
let edgeStartY: number | null = null

function onEdgeStart(event: PointerEvent): void {
  edgeStartY = event.clientY
}

function onEdgeEnd(event: PointerEvent): void {
  if (edgeStartY === null) return
  const dy = event.clientY - edgeStartY
  edgeStartY = null
  const total = criterion.value?.needs.length ?? 0
  if (dy > 80 && activeNeedIndex.value === 0) emit('back')
  else if (dy < -80 && activeNeedIndex.value === total - 1) emit('resume')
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

    <div
      class="world-needs-wrap"
      @pointerdown="onEdgeStart"
      @pointerup="onEdgeEnd"
      @pointercancel="edgeStartY = null"
    >
      <Swiper
        :key="criterion.id"
        direction="vertical"
        class="world-swiper"
        :slides-per-view="1"
        :space-between="14"
        :speed="620"
        :mousewheel="{ forceToAxis: false, releaseOnEdges: true }"
        :keyboard="{ enabled: true }"
        :modules="[Mousewheel, Keyboard]"
        :observer="true"
        @swiper="onSwiper"
        @slide-change="onNeedChange"
      >
        <SwiperSlide
          v-for="(need, index) in criterion.needs"
          :key="need.short"
          class="world-need-slide"
        >
          <article class="world-need" :class="{ active: activeNeedIndex === index }">
            <p class="need-short">{{ need.short }}</p>
            <h2 class="need-title">{{ need.need }}</h2>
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
            <a class="need-mail" :href="mailHref">{{ content.ui.contactMe }}</a>
          </article>
        </SwiperSlide>
      </Swiper>
      <div class="world-need-controls">
        <button
          type="button"
          class="need-step"
          :aria-label="content.ui.slidePrev"
          @click="prevNeed"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6" /></svg>
        </button>
        <button
          type="button"
          class="need-step"
          :aria-label="content.ui.slideNext"
          @click="nextNeed"
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </button>
      </div>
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

.world-needs-wrap {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  align-items: stretch;
  max-width: 920px;
  margin: 0 auto;
  padding-bottom: 2.5rem;
}

.world-swiper {
  height: min(560px, 72svh);
  width: 100%;
  min-width: 0;
}

.world-need-slide {
  height: 100%;
}

.world-need {
  height: 100%;
  overflow-y: auto;
  scrollbar-width: none;
  display: flex;
  flex-direction: column;
  padding: 1.6rem 1.7rem;
  background: var(--surface);
  border: 2px solid var(--border);
  border-inline-start: 6px solid var(--card-accent);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
}

.world-need::-webkit-scrollbar {
  display: none;
}

.world-need.active {
  border-color: var(--card-accent);
  box-shadow: 8px 8px 0 color-mix(in srgb, var(--card-accent) 30%, transparent);
}

/* Center short need content in its scene; auto margins collapse when tall. */
.world-need > .need-short {
  margin-block-start: auto;
}

.world-need > .need-mail:last-child {
  margin-block-end: auto;
}

.need-short {
  margin: 0 0 0.5rem;
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 0.8rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--card-accent-dark);
}

html[dir='rtl'] .need-short {
  text-transform: none;
}

.need-title {
  margin: 0 0 0.8rem;
  font-size: clamp(1.25rem, 2.4vw, 1.6rem);
  line-height: 1.35;
  text-wrap: balance;
}

.need-why {
  margin: 0 0 1rem;
  color: var(--text-muted);
  line-height: 1.65;
  max-width: 68ch;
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
  margin: 0 0 1.2rem;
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

.world-need-controls {
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 0.7rem;
}

.need-step {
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

.need-step:hover {
  border-color: var(--card-accent);
  transform: translateY(-2px);
}

@media (max-width: 640px) {
  .world-needs-wrap {
    grid-template-columns: 1fr;
  }

  .world-need-controls {
    flex-direction: row;
    justify-content: center;
  }

  .world-swiper {
    height: min(520px, 68svh);
  }
}
</style>
