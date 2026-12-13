<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'
import gsap from 'gsap'
import ParticleField from './ParticleField.vue'
import { useLocale, useResumeContent } from '../i18n'
import { ensureGsapPlugins } from '../lib/gsap'
import { scrollToId } from '../lib/scroll'
import { setPersona } from '../lib/persona'

const content = useResumeContent()
const { locale } = useLocale()
const prefersReducedMotion = usePreferredReducedMotion()
const headerRef = ref<HTMLElement | null>(null)
let heroContext: gsap.Context | undefined

interface NameToken {
  text: string
  animated: boolean
}

// Per-character tokens power the GSAP stagger entrance. Word-level split
// keeps spaces as real text nodes (accessible name stays intact) and
// avoids breaking Persian letter joining — there the whole name animates.
const nameTokens = computed<NameToken[]>(() => {
  const name = content.value.profile.name
  if (locale.value !== 'en') return [{ text: name, animated: false }]
  const tokens: NameToken[] = []
  name.split(' ').forEach((word, wordIndex, words) => {
    word.split('').forEach((char) => tokens.push({ text: char, animated: true }))
    if (wordIndex < words.length - 1) tokens.push({ text: ' ', animated: false })
  })
  return tokens
})

const marqueeSkills = computed(() =>
  content.value.skillGroups.flatMap((group) => group.skills.map((skill) => skill.name)),
)

// ---- Typing role rotator -------------------------------------------------
const typedRole = ref('')
let typingTimer: ReturnType<typeof setTimeout> | undefined

function stopTyping(): void {
  if (typingTimer !== undefined) {
    clearTimeout(typingTimer)
    typingTimer = undefined
  }
}

function startTyping(): void {
  stopTyping()
  const roles = content.value.profile.roles
  typedRole.value = ''
  if (prefersReducedMotion.value || roles.length === 0) {
    typedRole.value = roles[0] ?? ''
    return
  }
  let roleIndex = 0
  let charIndex = 0
  let deleting = false
  const tick = (): void => {
    const current = roles[roleIndex % roles.length] ?? ''
    if (!deleting) {
      charIndex += 1
      if (charIndex >= current.length) {
        typedRole.value = current
        deleting = true
        typingTimer = setTimeout(tick, 1600)
        return
      }
    } else {
      charIndex -= 1
      if (charIndex <= 0) {
        charIndex = 0
        deleting = false
        roleIndex += 1
      }
    }
    typedRole.value = current.slice(0, charIndex)
    typingTimer = setTimeout(tick, deleting ? 28 : 58)
  }
  tick()
}

watch(
  () => content.value.profile.roles,
  () => startTyping(),
)

// ---- Animated counters ---------------------------------------------------
const stats = computed(() => {
  const verifiedReports =
    content.value.projects[0]?.highlights?.filter((highlight) => highlight.verified).length ?? 0
  const skillCount = content.value.skillGroups.reduce(
    (total, group) => total + group.skills.length,
    0,
  )
  return [
    { value: content.value.projects.length, label: content.value.ui.statsProjects },
    { value: verifiedReports, label: content.value.ui.statsVerified },
    { value: skillCount, label: content.value.ui.statsSkills },
  ]
})

const displayedStats = ref<number[]>(stats.value.map(() => 0))

function animateCounters(): void {
  if (prefersReducedMotion.value) {
    displayedStats.value = stats.value.map((stat) => stat.value)
    return
  }
  try {
    stats.value.forEach((stat, index) => {
      const progress = { value: 0 }
      gsap.to(progress, {
        value: stat.value,
        duration: 1.5,
        delay: 0.9 + index * 0.12,
        ease: 'power2.out',
        onUpdate: () => {
          displayedStats.value[index] = Math.round(progress.value)
        },
      })
    })
  } catch {
    displayedStats.value = stats.value.map((stat) => stat.value)
  }
}

// ---- GSAP entrance, parallax, magnetic CTAs ------------------------------
function initHeroAnimations(): void {
  if (!headerRef.value || prefersReducedMotion.value) return
  ensureGsapPlugins()
  try {
    heroContext = gsap.context(() => {
      gsap.fromTo(
        '.hero-char',
        { y: 46, opacity: 0, rotateX: -65 },
        { y: 0, opacity: 1, rotateX: 0, duration: 0.85, ease: 'back.out(1.6)', stagger: 0.04, delay: 0.08 },
      )
      gsap.fromTo(
        '.hero-fade',
        { y: 22, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.09, delay: 0.45 },
      )
      gsap.fromTo(
        '.hero-visual',
        { x: 64, opacity: 0, rotateY: -8 },
        { x: 0, opacity: 1, rotateY: 0, duration: 1, ease: 'power3.out', delay: 0.35 },
      )
      gsap.fromTo(
        '.hero-stat',
        { y: 18, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)', stagger: 0.1, delay: 0.85 },
      )
      gsap.fromTo(
        '.hero-chip',
        { scale: 0.6, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.55, ease: 'back.out(2.2)', stagger: 0.14, delay: 1.1 },
      )
      gsap.to('.hero-chip', {
        y: -8,
        duration: 2.4,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
        stagger: 0.6,
        delay: 1.8,
      })
      gsap.to('.orb-1', { y: 22, x: 14, duration: 5, ease: 'sine.inOut', repeat: -1, yoyo: true })
      gsap.to('.orb-2', { y: -18, x: -12, duration: 6.5, ease: 'sine.inOut', repeat: -1, yoyo: true })
      gsap.to('.orb-3', { y: 14, duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true })
      gsap.to('.particle-wrap', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: '.site-header', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.hero-visual', {
        y: 44,
        ease: 'none',
        scrollTrigger: { trigger: '.site-header', start: 'top top', end: 'bottom top', scrub: true },
      })

      // Magnetic hover pull on the CTA buttons
      if (typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        gsap.utils.toArray<HTMLElement>('.magnetic').forEach((button) => {
          const xTo = gsap.quickTo(button, 'x', { duration: 0.4, ease: 'power3' })
          const yTo = gsap.quickTo(button, 'y', { duration: 0.4, ease: 'power3' })
          button.addEventListener('pointermove', (event) => {
            const rect = button.getBoundingClientRect()
            xTo((event.clientX - rect.left - rect.width / 2) * 0.22)
            yTo((event.clientY - rect.top - rect.height / 2) * 0.3)
          })
          button.addEventListener('pointerleave', () => {
            xTo(0)
            yTo(0)
          })
        })
      }
    }, headerRef.value)
  } catch {
    heroContext = undefined
  }
}

onMounted(() => {
  startTyping()
  initHeroAnimations()
  animateCounters()
})

onUnmounted(() => {
  stopTyping()
  heroContext?.revert()
})

function scrollToIdFromHero(id: string): void {
  scrollToId(id)
}

function choosePath(id: 'economics' | 'development' | 'devops'): void {
  setPersona(id)
  scrollToId('paths')
}
</script>

<template>
  <header ref="headerRef" class="site-header" role="banner">
    <div class="particle-wrap" aria-hidden="true">
      <ParticleField />
    </div>
    <span class="orb orb-1" aria-hidden="true" />
    <span class="orb orb-2" aria-hidden="true" />
    <span class="orb orb-3" aria-hidden="true" />
    <div class="site-header-inner">
      <div class="hero-grid">
        <div class="hero-copy">
          <p class="hero-badge hero-fade">
            <span class="hero-badge-dot" aria-hidden="true" />
            {{ content.ui.heroBadge }}
          </p>
          <h1 class="site-header-name"><span v-for="(token, index) in nameTokens" :key="index" :class="{ 'hero-char': token.animated }">{{ token.text }}</span></h1>
          <p class="hero-typed hero-fade" aria-hidden="true">
            <span>{{ typedRole }}</span><span class="typed-caret" />
          </p>
          <p class="site-header-tagline hero-fade">{{ content.profile.tagline }}</p>
          <p v-if="content.profile.nowFocus" class="now-focus hero-fade">{{ content.profile.nowFocus }}</p>
          <div class="hero-ctas hero-fade">
            <button type="button" class="btn-primary magnetic" @click="scrollToIdFromHero('projects')">
              {{ content.ui.viewProjects }}
            </button>
            <button type="button" class="btn-ghost magnetic" @click="scrollToIdFromHero('contact')">
              {{ content.ui.contactMe }}
            </button>
          </div>
          <div class="hero-paths hero-fade" role="group" :aria-label="content.ui.personaHeading">
            <button
              v-for="persona in content.personas"
              :key="persona.id"
              type="button"
              class="hero-path-chip"
              @click="choosePath(persona.id)"
            >
              {{ persona.label }}
            </button>
          </div>
          <ul class="hero-stats">
            <li v-for="(stat, index) in stats" :key="stat.label" class="hero-stat">
              <span class="sr-only">{{ stat.value }} {{ stat.label }}</span>
              <span class="hero-stat-visual" aria-hidden="true">
                <strong>{{ displayedStats[index] }}</strong>
                <span class="hero-stat-label">{{ stat.label }}</span>
              </span>
            </li>
          </ul>
          <nav
            v-if="content.academicProfiles.length"
            :aria-label="content.ui.academicNavLabel"
            class="academic-profiles hero-fade"
          >
            <a
              v-for="entry in content.academicProfiles"
              :key="entry.url"
              :href="entry.url"
              target="_blank"
              rel="noopener noreferrer"
            >
              {{ entry.label }}
            </a>
          </nav>
        </div>

        <div class="hero-visual-wrap">
          <div class="hero-visual" aria-hidden="true">
            <div class="hero-visual-head">
              <span class="visual-dot" /><span class="visual-dot" /><span class="visual-dot" />
              <span class="hero-visual-title">{{ content.ui.archTitle }}</span>
            </div>
            <svg class="arch-diagram" viewBox="0 0 700 420" role="presentation">
              <path class="flow-path" d="M138 210 H196" />
              <path class="flow-path" d="M320 200 C352 170 340 92 378 82" />
              <path class="flow-path" d="M320 210 H378" />
              <path class="flow-path" d="M320 220 C352 250 340 330 378 340" />
              <path class="flow-path" d="M532 200 C500 120 500 62 532 59" />
              <path class="flow-path" d="M532 204 C516 182 516 168 532 160" />
              <path class="flow-path" d="M532 216 C516 236 516 248 532 254" />
              <path class="flow-path" d="M532 224 C506 300 506 340 532 351" />
              <g class="node">
                <rect x="20" y="186" width="118" height="48" rx="12" />
                <text x="79" y="216">Clients</text>
              </g>
              <g class="node node-accent">
                <rect x="196" y="186" width="124" height="48" rx="12" />
                <text x="258" y="216">HAProxy</text>
              </g>
              <g class="node">
                <rect x="378" y="58" width="154" height="48" rx="12" />
                <text x="455" y="88">Laravel · 01</text>
              </g>
              <g class="node">
                <rect x="378" y="186" width="154" height="48" rx="12" />
                <text x="455" y="216">Laravel · 02</text>
              </g>
              <g class="node">
                <rect x="378" y="314" width="154" height="48" rx="12" />
                <text x="455" y="344">Laravel · 03</text>
              </g>
              <g class="node node-service">
                <rect x="532" y="38" width="148" height="42" rx="12" />
                <text x="606" y="65">MySQL</text>
              </g>
              <g class="node node-service">
                <rect x="532" y="136" width="148" height="42" rx="12" />
                <text x="606" y="163">Redis</text>
              </g>
              <g class="node node-service">
                <rect x="532" y="234" width="148" height="42" rx="12" />
                <text x="606" y="261">Kafka</text>
              </g>
              <g class="node node-service">
                <rect x="532" y="332" width="148" height="42" rx="12" />
                <text x="606" y="359">Elasticsearch</text>
              </g>
            </svg>
          </div>
          <span class="hero-chip chip-a"><span class="chip-live-dot" />pubg-sell.ir</span>
          <span class="hero-chip chip-b">{{ stats[1].value }}× {{ content.ui.statsVerified }}</span>
          <span class="hero-chip chip-c">3-Node · HAProxy · Ubuntu 24.04</span>
        </div>
      </div>

      <button type="button" class="scroll-hint hero-fade" @click="scrollToIdFromHero('about')">
        {{ content.ui.scrollHint }}
        <span class="scroll-hint-chevron" aria-hidden="true"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6" /></svg></span>
      </button>
    </div>
    <div class="marquee" dir="ltr" aria-hidden="true">
      <div class="marquee-track">
        <span v-for="skill in marqueeSkills" :key="`a-${skill}`" class="marquee-item">{{ skill }} ✦</span>
        <span v-for="skill in marqueeSkills" :key="`b-${skill}`" class="marquee-item">{{ skill }} ✦</span>
      </div>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: relative;
  overflow: hidden;
  margin: 0 -1.25rem 2.5rem;
  padding: 5.5rem 1.25rem 7.5rem;
  min-height: clamp(560px, 88vh, 780px);
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #0f172a;
  background-image:
    radial-gradient(720px 420px at 85% -10%, rgba(34, 197, 94, 0.18), transparent 60%),
    linear-gradient(rgba(148, 163, 184, 0.12) 1px, transparent 1px),
    linear-gradient(90deg, rgba(148, 163, 184, 0.12) 1px, transparent 1px);
  background-size:
    auto,
    44px 44px,
    44px 44px;
  color: #f8fafc;
}

.particle-wrap {
  position: absolute;
  inset: 0;
}

.site-header-inner {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 1140px;
  margin: 0 auto;
}

.hero-grid {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  gap: 3rem;
  align-items: center;
}

.hero-copy {
  text-align: start;
  min-width: 0;
}

.orb {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(34, 197, 94, 0.32), rgba(34, 197, 94, 0) 70%);
  pointer-events: none;
}

.orb-1 {
  width: 420px;
  height: 420px;
  top: -140px;
  inset-inline-start: -70px;
}

.orb-2 {
  width: 300px;
  height: 300px;
  bottom: -110px;
  inset-inline-end: 6%;
}

.orb-3 {
  width: 180px;
  height: 180px;
  top: 16%;
  inset-inline-end: 22%;
}

.hero-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  margin: 0 0 1.1rem;
  padding: 0.4rem 1rem;
  font-size: 0.82rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: #86efac;
  background: rgba(34, 197, 94, 0.12);
  border: 2px solid rgba(34, 197, 94, 0.45);
  border-radius: 8px;
}

.hero-badge-dot {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: #34d399;
  box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.55);
  animation: badge-pulse 2s ease-out infinite;
}

@keyframes badge-pulse {
  0% {
    box-shadow: 0 0 0 0 rgba(52, 211, 153, 0.55);
  }
  70% {
    box-shadow: 0 0 0 9px rgba(52, 211, 153, 0);
  }
  100% {
    box-shadow: 0 0 0 0 rgba(52, 211, 153, 0);
  }
}

.site-header-name {
  margin: 0;
  font-size: clamp(2.9rem, 6.5vw, 4.6rem);
  font-weight: 700;
  line-height: 1.05;
  text-shadow: 0 3px 18px rgba(15, 23, 42, 0.4);
  perspective: 600px;
}

.hero-char {
  display: inline-block;
  will-change: transform, opacity;
}

.hero-typed {
  margin: 0.8rem 0 0;
  min-height: 1.6em;
  font-size: clamp(1.3rem, 3vw, 1.8rem);
  font-weight: 700;
  color: #4ade80;
}

.typed-caret {
  display: inline-block;
  width: 2px;
  height: 1em;
  margin-inline-start: 3px;
  vertical-align: -0.12em;
  background: #fff;
  animation: caret-blink 0.85s steps(1) infinite;
}

@keyframes caret-blink {
  0%,
  55% {
    opacity: 1;
  }
  56%,
  100% {
    opacity: 0;
  }
}

.site-header-tagline {
  margin: 0.6rem 0 0;
  font-size: clamp(1rem, 2.2vw, 1.2rem);
  opacity: 0.92;
}

.now-focus {
  margin: 0.85rem 0 0;
  max-width: 52ch;
  font-size: 0.98rem;
  line-height: 1.5;
  color: #94a3b8;
  opacity: 1;
}

.hero-ctas {
  display: flex;
  flex-wrap: wrap;
  gap: 0.8rem;
  margin-top: 1.7rem;
}

.magnetic {
  will-change: transform;
}

.btn-primary,
.btn-ghost {
  font: inherit;
  font-size: 0.98rem;
  font-weight: 700;
  border-radius: 8px;
  padding: 0.75rem 1.5rem;
  min-height: 48px;
  cursor: pointer;
  transition: box-shadow 0.2s ease, background-color 0.2s ease;
}

.btn-primary {
  color: #0f172a;
  background: #22c55e;
  border: 2px solid #22c55e;
  box-shadow: 6px 6px 0 rgba(34, 197, 94, 0.35);
}

.btn-primary:hover {
  box-shadow: 9px 9px 0 rgba(34, 197, 94, 0.45);
}

.btn-ghost {
  color: #f8fafc;
  background: transparent;
  border: 2px solid #475569;
}

.btn-ghost:hover {
  background: rgba(34, 197, 94, 0.14);
}

.hero-paths {
  display: flex;
  flex-wrap: wrap;
  gap: 0.55rem;
  margin-top: 1.15rem;
}

.hero-path-chip {
  font: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  color: #86efac;
  background: rgba(34, 197, 94, 0.1);
  border: 2px solid rgba(34, 197, 94, 0.45);
  border-radius: 8px;
  padding: 0.5rem 1.05rem;
  min-height: 44px;
  cursor: pointer;
  transition:
    background-color 0.2s ease,
    transform 0.2s ease,
    border-color 0.2s ease;
}

.hero-path-chip:hover {
  background: rgba(34, 197, 94, 0.22);
  border-color: #22c55e;
  transform: translateY(-1px);
}

.hero-stats {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 0.85rem;
  list-style: none;
  margin: 2rem 0 0;
  padding: 0;
}

.hero-stat {
  background: #1b2336;
  border: 2px solid #475569;
  border-radius: 6px;
  padding: 0.7rem 1.3rem;
}

.hero-stat-visual {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.1rem;
}

.hero-stats strong {
  font-size: 1.8rem;
  font-weight: 700;
  line-height: 1.1;
  color: #4ade80;
}

.hero-stat-label {
  font-size: 0.82rem;
  color: #94a3b8;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
}

.academic-profiles {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 0.6rem;
  margin: 1.3rem 0 0;
}

.academic-profiles a {
  color: #f8fafc;
  text-decoration: none;
  font-size: 0.88rem;
  font-weight: 600;
  border: 2px solid #475569;
  background: transparent;
  border-radius: 8px;
  padding: 0.35rem 1rem;
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.academic-profiles a:hover {
  background: rgba(34, 197, 94, 0.16);
  transform: translateY(-1px);
  color: #f8fafc;
}

/* --- Architecture visual panel --- */

.hero-visual-wrap {
  position: relative;
  margin: 16px 10px;
}

.hero-visual {
  background: #1b2336;
  border: 2px solid #475569;
  border-radius: 6px;
  padding: 1rem 1.1rem 0.6rem;
  box-shadow: 10px 10px 0 rgba(34, 197, 94, 0.25);
}

.hero-visual-head {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  margin-bottom: 0.4rem;
}

.visual-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.35);
}

.visual-dot:first-child {
  background: #f87171;
}

.visual-dot:nth-child(2) {
  background: #fbbf24;
}

.visual-dot:nth-child(3) {
  background: #34d399;
}

.hero-visual-title {
  margin-inline-start: 0.5rem;
  font-size: 0.78rem;
  font-weight: 600;
  letter-spacing: 0.18em;
  text-transform: uppercase;
  color: #94a3b8;
}

.arch-diagram {
  width: 100%;
  height: auto;
  display: block;
}

.arch-diagram .flow-path {
  fill: none;
  stroke: rgba(74, 222, 128, 0.8);
  stroke-width: 2;
  stroke-dasharray: 6 8;
  animation: flow-dash 1.1s linear infinite;
}

@keyframes flow-dash {
  to {
    stroke-dashoffset: -28;
  }
}

.arch-diagram .node rect {
  fill: rgba(15, 23, 42, 0.55);
  stroke: #475569;
  stroke-width: 2;
}

.arch-diagram .node-accent rect {
  fill: rgba(34, 197, 94, 0.16);
  stroke: #22c55e;
}

.arch-diagram .node-service rect {
  fill: rgba(15, 23, 42, 0.35);
}

.arch-diagram .node text {
  fill: #f8fafc;
  font-size: 15px;
  font-weight: 600;
  text-anchor: middle;
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
}

.arch-diagram .node-service text {
  font-size: 13.5px;
  fill: #94a3b8;
}

.hero-chip {
  position: absolute;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  padding: 0.45rem 0.95rem;
  font-size: 0.8rem;
  font-weight: 700;
  color: #f8fafc;
  background: #0f172a;
  border: 2px solid #22c55e;
  border-radius: 8px;
  box-shadow: 5px 5px 0 rgba(34, 197, 94, 0.3);
  white-space: nowrap;
}

.chip-live-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #34d399;
}

.chip-a {
  top: -16px;
  inset-inline-start: 22px;
}

.chip-b {
  bottom: 70px;
  inset-inline-end: -12px;
}

.chip-c {
  bottom: -16px;
  inset-inline-start: 48px;
}

.scroll-hint {
  margin: 2.4rem auto 0;
  font: inherit;
  font-size: 0.9rem;
  color: #cbd5e1;
  background: #1b2336;
  border: 2px solid #475569;
  border-radius: 8px;
  padding: 0.5rem 1.25rem;
  min-height: 44px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.4rem;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.scroll-hint:hover {
  background: rgba(34, 197, 94, 0.16);
  transform: translateY(2px);
}

.scroll-hint-chevron {
  display: inline-block;
  animation: chevron-bounce 1.8s ease-in-out infinite;
}

.scroll-hint-chevron svg {
  display: block;
  width: 16px;
  height: 16px;
}

@keyframes chevron-bounce {
  0%,
  100% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(3px);
  }
}

.marquee {
  position: absolute;
  bottom: 1.4rem;
  inset-inline: 0;
  overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-scroll 32s linear infinite;
}

.marquee:hover .marquee-track {
  animation-play-state: paused;
}

.marquee-item {
  margin-right: 2.75rem;
  white-space: nowrap;
  font-size: 0.92rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: #94a3b8;
}

@keyframes marquee-scroll {
  from {
    transform: translateX(0);
  }
  to {
    transform: translateX(-50%);
  }
}

@media (max-width: 900px) {
  .site-header {
    padding-top: 3.5rem;
    min-height: 0;
  }

  .hero-grid {
    grid-template-columns: 1fr;
    gap: 2.6rem;
  }
}

@media (max-width: 540px) {
  .chip-b {
    inset-inline-end: 0;
  }

  .hero-chip {
    font-size: 0.72rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .marquee {
    display: none;
  }

  .arch-diagram .flow-path {
    animation: none;
  }
}
</style>
