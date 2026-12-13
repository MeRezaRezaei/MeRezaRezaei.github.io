<script setup lang="ts">
import { onBeforeUnmount, onMounted } from 'vue'
import ParticleField from './ParticleField.vue'
import { useResumeContent } from '../i18n'
import type { CriterionId } from '../i18n/types'
import { setCriterion, setPersona } from '../lib/persona'

const emit = defineEmits<{ enter: []; resume: []; proof: [] }>()

const content = useResumeContent()

const svgAttrs =
  'width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'
const criterionIcons: Record<CriterionId, string> = {
  economy: `<svg ${svgAttrs}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>`,
  it: `<svg ${svgAttrs}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>`,
}

let suppressClickUntil = 0
let gestureStart: { x: number; y: number } | null = null

function enter(id: CriterionId): void {
  if (Date.now() < suppressClickUntil) return
  setCriterion(id)
  if (id === 'economy') setPersona('economics')
  emit('enter')
}

// Directional gestures are decisions, not decoration:
//   swipe → IT world · swipe ← Economy world (mirrored in RTL)
//   swipe ↑ Proof (evidence scene) · swipe ↓ Resume start
function onGestureStart(event: PointerEvent): void {
  gestureStart = { x: event.clientX, y: event.clientY }
}

function onGestureEnd(event: PointerEvent): void {
  if (!gestureStart) return
  const dx = event.clientX - gestureStart.x
  const dy = event.clientY - gestureStart.y
  gestureStart = null
  if (Math.max(Math.abs(dx), Math.abs(dy)) < 64) return
  const rtl = document.documentElement.dir === 'rtl'
  if (Math.abs(dx) > Math.abs(dy)) {
    enter(dx > 0 ? (rtl ? 'economy' : 'it') : rtl ? 'it' : 'economy')
  } else if (dy < 0) {
    emit('proof')
  } else {
    emit('resume')
  }
  // Block the click that trails a swipe-release on a world half.
  suppressClickUntil = Date.now() + 600
}

function onKey(event: KeyboardEvent): void {
  const rtl = document.documentElement.dir === 'rtl'
  if (event.key === 'ArrowRight') enter(rtl ? 'economy' : 'it')
  else if (event.key === 'ArrowLeft') enter(rtl ? 'it' : 'economy')
  else if (event.key === 'ArrowUp') emit('proof')
  else if (event.key === 'ArrowDown') emit('resume')
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
})
</script>

<template>
  <div class="gateway-view" @pointerdown="onGestureStart" @pointerup="onGestureEnd">
    <ParticleField class="gateway-particles" />
    <div class="gateway-top">
      <span class="gateway-name"><span class="brand-mark" aria-hidden="true">RR</span>{{ content.profile.name }}</span>
      <span class="gateway-tagline">{{ content.profile.tagline }}</span>
    </div>
    <svg class="gw-edge gw-edge--top" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6" /></svg>
    <svg class="gw-edge gw-edge--bottom" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
    <svg class="gw-edge gw-edge--left" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
    <svg class="gw-edge gw-edge--right" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
    <div class="gateway-worlds" role="group" :aria-label="content.ui.criteriaHeading">
      <button
        v-for="criterion in content.criteria"
        :key="criterion.id"
        type="button"
        class="gateway-world"
        :class="`gateway-world--${criterion.id}`"
        :aria-label="`${criterion.label} — ${criterion.cameFor}`"
        @click="enter(criterion.id)"
      >
        <span class="gw-icon" aria-hidden="true" v-html="criterionIcons[criterion.id]" />
        <span class="gw-label">{{ criterion.label }}</span>
        <span class="gw-camefor">{{ criterion.cameFor }}</span>
        <span class="gw-needs" aria-hidden="true">
          <span v-for="need in criterion.needs" :key="need.short" class="gw-chip">{{ need.short }}</span>
        </span>
        <svg
          class="gw-arrow"
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          aria-hidden="true"
        >
          <path d="M5 12h14" />
          <path d="m12 5 7 7-7 7" />
        </svg>
      </button>
    </div>
  </div>
</template>

<style scoped>
.gateway-view {
  position: relative;
  min-height: 100svh;
  margin: 0 -1.25rem -3rem;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: #0f172a;
  animation: gateway-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) both;
}

@keyframes gateway-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.gateway-particles {
  position: absolute;
  inset: 0;
  z-index: 0;
}

.gw-edge {
  position: absolute;
  z-index: 3;
  color: #94a3b8;
  pointer-events: none;
  animation: gw-pulse 2.4s ease-in-out infinite;
}

.gw-edge--top {
  top: 4.2rem;
  left: 50%;
  transform: translateX(-50%);
}

.gw-edge--bottom {
  bottom: 1.1rem;
  left: 50%;
  transform: translateX(-50%);
}

.gw-edge--left {
  left: 1rem;
  top: 50%;
  transform: translateY(-50%);
}

.gw-edge--right {
  right: 1rem;
  top: 50%;
  transform: translateY(-50%);
}

:global(html[dir='rtl'] .gw-edge--left),
:global(html[dir='rtl'] .gw-edge--right) {
  transform: translateY(-50%) scaleX(-1);
}

@keyframes gw-pulse {
  0%,
  100% {
    opacity: 0.35;
  }
  50% {
    opacity: 0.9;
  }
}

.gateway-top {
  position: relative;
  z-index: 2;
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  justify-content: space-between;
  gap: 0.4rem 2rem;
  padding: 1.4rem 2rem 0;
}

.gateway-name {
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 1.05rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #f8fafc;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
}

.brand-mark {
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  flex-shrink: 0;
  border-radius: 6px;
  background: var(--accent);
  color: var(--on-accent);
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 0.85rem;
  font-weight: 700;
  letter-spacing: normal;
}

.gateway-tagline {
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 0.78rem;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #94a3b8;
}

.gateway-worlds {
  position: relative;
  z-index: 1;
  flex: 1;
  display: flex;
  min-height: 0;
}

.gateway-world {
  --card-accent: #38bdf8;
  --card-accent-dark: #7dd3fc;
  flex: 1 1 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 1.1rem;
  padding: 3rem clamp(1.5rem, 5vw, 4rem);
  font: inherit;
  text-align: start;
  color: #f8fafc;
  background: color-mix(in srgb, var(--card-accent) 13%, #0f172a);
  border: 0;
  border-inline-start: 1px solid rgba(148, 163, 184, 0.25);
  cursor: pointer;
  transition:
    flex-grow 0.55s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.3s ease;
}

.gateway-world--economy {
  --card-accent: #f59e0b;
  --card-accent-dark: #fbbf24;
}

.gateway-world--it {
  --card-accent: #22c55e;
  --card-accent-dark: #4ade80;
}

.gateway-world:hover,
.gateway-world:focus-visible {
  flex-grow: 1.4;
  background: color-mix(in srgb, var(--card-accent) 24%, #0f172a);
}

.gw-icon {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  border-radius: 6px;
  color: #0f172a;
  background: linear-gradient(135deg, var(--card-accent-dark), var(--card-accent));
  box-shadow: 8px 8px 0 rgba(0, 0, 0, 0.4);
}

.gw-label {
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: clamp(1.7rem, 3.4vw, 2.6rem);
  font-weight: 700;
  line-height: 1.15;
  text-wrap: balance;
}

.gw-camefor {
  max-width: 38ch;
  font-size: clamp(1rem, 1.6vw, 1.2rem);
  line-height: 1.6;
  color: #cbd5e1;
  text-wrap: balance;
}

.gw-needs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
}

.gw-chip {
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 0.75rem;
  font-weight: 600;
  color: var(--card-accent-dark);
  border: 2px solid var(--card-accent);
  border-radius: 4px;
  padding: 0.2rem 0.6rem;
}

.gw-arrow {
  margin-top: 0.4rem;
  color: var(--card-accent);
  transition: transform 0.3s ease;
}

.gateway-world:hover .gw-arrow,
.gateway-world:focus-visible .gw-arrow {
  transform: translateX(8px);
}

:global(html[dir='rtl'] .gateway-world:hover .gw-arrow),
:global(html[dir='rtl'] .gateway-world:focus-visible .gw-arrow) {
  transform: translateX(-8px) scaleX(-1);
}

:global(html[dir='rtl'] .gw-arrow) {
  transform: scaleX(-1);
}

@media (max-width: 760px) {
  .gateway-worlds {
    flex-direction: column;
  }

  .gateway-world {
    flex: 1 1 0;
    min-height: 0;
    padding: 1.6rem 1.4rem;
    gap: 0.7rem;
  }

  .gw-icon {
    width: 56px;
    height: 56px;
  }

  .gateway-world:hover,
  .gateway-world:focus-visible {
    flex-grow: 0;
  }

  .gateway-tagline {
    display: none;
  }
}
</style>
