<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'
import gsap from 'gsap'
import ParticleField from './ParticleField.vue'
import { useLocale, useResumeContent } from '../i18n'
import type { Criterion, CriterionId } from '../i18n/types'
import { contact } from '../data/resume'
import { ensureGsapPlugins } from '../lib/gsap'
import { scrollToId } from '../lib/scroll'
import { setCriterion, setPersona, usePersona } from '../lib/persona'

const content = useResumeContent()
const { locale } = useLocale()
const { activeCriterion } = usePersona()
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
const counterTweens: ReturnType<typeof gsap.to>[] = []

function animateCounters(): void {
  if (prefersReducedMotion.value) {
    displayedStats.value = stats.value.map((stat) => stat.value)
    return
  }
  try {
    stats.value.forEach((stat, index) => {
      const progress = { value: 0 }
      counterTweens.push(gsap.to(progress, {
        value: stat.value,
        duration: 1.5,
        delay: 0.9 + index * 0.12,
        ease: 'power2.out',
        onUpdate: () => {
          displayedStats.value[index] = Math.round(progress.value)
        },
      }))
    })
  } catch {
    displayedStats.value = stats.value.map((stat) => stat.value)
  }
}

// ---- Path cards ------------------------------------------------------------
const svgAttrs =
  'width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'
const criterionIcons: Record<CriterionId, string> = {
  economy: `<svg ${svgAttrs}><polyline points="23 6 13.5 15.5 8.5 10.5 1 18" /><polyline points="17 6 23 6 23 12" /></svg>`,
  it: `<svg ${svgAttrs}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>`,
}

function mailHrefFor(criterion: Criterion): string {
  return `mailto:${contact.email}?subject=${encodeURIComponent(criterion.mailSubject)}`
}

function chooseCriterion(id: CriterionId): void {
  const turningOn = activeCriterion.value !== id
  setCriterion(turningOn ? id : null)
  if (!turningOn) setPersona(null)
  if (turningOn && id === 'economy') setPersona('economics')
  if (turningOn) scrollToId('paths')
}

// ---- GSAP entrance + decorative parallax ---------------------------------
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
        { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', stagger: 0.08, delay: 0.45 },
      )
      gsap.fromTo(
        '.path-card',
        { y: 28, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.75, ease: 'power3.out', stagger: 0.12, delay: 0.7 },
      )
      gsap.fromTo(
        '.hero-stat',
        { y: 18, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)', stagger: 0.1, delay: 1.05 },
      )
      gsap.to('.orb-1', { y: 22, x: 14, duration: 5, ease: 'sine.inOut', repeat: -1, yoyo: true })
      gsap.to('.orb-2', { y: -18, x: -12, duration: 6.5, ease: 'sine.inOut', repeat: -1, yoyo: true })
      gsap.to('.orb-3', { y: 14, duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true })
      // Decorative-only parallax (ui-ux-pro-max GSAP rule: never move text)
      gsap.to('.particle-wrap', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: '.site-header', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.orb-1', {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: { trigger: '.site-header', start: 'top top', end: 'bottom top', scrub: true },
      })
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
  counterTweens.forEach((tween) => tween.kill())
  counterTweens.length = 0
  heroContext?.revert()
})

function scrollToAbout(): void {
  scrollToId('about')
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
      <p class="hero-badge hero-fade">
        <span class="hero-badge-dot" aria-hidden="true" />
        {{ content.ui.heroBadge }}
      </p>
      <h1 class="site-header-name"><span v-for="(token, index) in nameTokens" :key="index" :class="{ 'hero-char': token.animated }">{{ token.text }}</span></h1>
      <p class="hero-typed hero-fade" aria-hidden="true">
        <span>{{ typedRole }}</span><span class="typed-caret" />
      </p>
      <p class="site-header-tagline hero-fade">{{ content.profile.tagline }}</p>
      <p class="hero-situation hero-fade">{{ content.ui.heroSituation }}</p>
      <p v-if="content.profile.nowFocus" class="now-focus hero-fade">{{ content.profile.nowFocus }}</p>

      <div class="path-grid">
        <article
          v-for="criterion in content.criteria"
          :key="criterion.id"
          class="path-card"
          :class="[`path-card--${criterion.id}`, { active: activeCriterion === criterion.id }]"
        >
          <div class="path-card-head">
            <span class="path-icon" aria-hidden="true" v-html="criterionIcons[criterion.id]" />
            <h2 class="path-label">{{ criterion.label }}</h2>
          </div>
          <p class="path-situation">{{ criterion.cameFor }}</p>
          <div class="path-needs">
            <span v-for="need in criterion.needs" :key="need.short" class="path-need-chip">{{ need.short }}</span>
          </div>
          <div class="path-card-actions">
            <button
              type="button"
              class="path-select"
              :aria-pressed="activeCriterion === criterion.id"
              :aria-label="`${content.ui.selectPath}: ${criterion.label}`"
              @click="chooseCriterion(criterion.id)"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>
            </button>
            <a class="path-mail" :href="mailHrefFor(criterion)" :aria-label="content.ui.contactMe">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2" /><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" /></svg>
            </a>
          </div>
        </article>
      </div>

      <div class="proof-strip hero-fade" :aria-label="content.ui.evidence">
        <span class="proof-strip-label">{{ content.ui.evidence }}</span>
        <a class="proof-link" href="https://pubg-sell.ir" target="_blank" rel="noopener noreferrer">
          <span class="proof-dot" aria-hidden="true" />pubg-sell.ir
        </a>
        <a
          class="proof-link"
          href="https://github.com/MeRezaRezaei/teleframe"
          target="_blank"
          rel="noopener noreferrer"
          >GitHub — teleframe</a
        >
        <a
          class="proof-link"
          href="https://bugs.mysql.com/search.php?cmd=display&status=All&severity=all&reporter=18381328"
          target="_blank"
          rel="noopener noreferrer"
          >MySQL Verified ×{{ stats[1].value }}</a
        >
        <a
          class="proof-link"
          href="https://doi.org/10.17605/OSF.IO/NQSE8"
          target="_blank"
          rel="noopener noreferrer"
          >OSF DOI</a
        >
        <a
          class="proof-link"
          href="https://orcid.org/0009-0001-7225-2608"
          target="_blank"
          rel="noopener noreferrer"
          >ORCID</a
        >
      </div>

      <div class="hero-meta-row">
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

      <button type="button" class="scroll-hint hero-fade" @click="scrollToAbout">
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
  /* Hero is always dark: derive a lightened accent for text on it so both
     color schemes and both criteria palettes keep AA contrast. */
  --hero-accent-text: color-mix(in srgb, var(--accent) 45%, #ffffff);
  position: relative;
  overflow: hidden;
  margin: 0 -1.25rem 2.5rem;
  padding: 2.2rem 1.25rem 5.5rem;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  background-color: #0f172a;
  background-image:
    radial-gradient(720px 420px at 85% -10%, color-mix(in srgb, var(--accent) 5%, transparent), transparent 60%),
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
  text-align: start;
}

.orb {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, color-mix(in srgb, var(--accent) 6%, transparent), transparent 70%);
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
  color: var(--hero-accent-text);
  background: color-mix(in srgb, var(--accent) 14%, transparent);
  border: 2px solid color-mix(in srgb, var(--accent) 50%, transparent);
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
  font-size: clamp(2.4rem, 5vw, 3.6rem);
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
  color: var(--hero-accent-text);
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

.hero-situation {
  margin: 0.7rem 0 0;
  font-size: clamp(1rem, 1.5vw, 1.12rem);
  line-height: 1.65;
  color: #cbd5e1;
  max-width: 72ch;
  text-wrap: balance;
}

.now-focus {
  margin: 0.55rem 0 0;
  max-width: 62ch;
  font-size: 0.98rem;
  line-height: 1.5;
  color: #94a3b8;
}

/* --- Interaction path cards (the landing routing) --- */

.path-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
  margin-top: 1.4rem;
}

.path-card {
  --card-accent: #38bdf8;
  --card-accent-dark: #7dd3fc;
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  padding: 1.05rem 1.2rem;
  background: #1b2336;
  border: 2px solid #475569;
  border-top: 6px solid var(--card-accent);
  border-radius: 6px;
  box-shadow: 8px 8px 0 color-mix(in srgb, var(--card-accent) 22%, transparent);
  transition:
    transform 0.22s ease,
    border-color 0.22s ease,
    box-shadow 0.22s ease;
}

.path-card--economy {
  --card-accent: #f59e0b;
  --card-accent-dark: #fbbf24;
}

.path-card--it {
  --card-accent: #22c55e;
  --card-accent-dark: #4ade80;
}

.path-card:hover {
  transform: translate(-3px, -3px);
  border-color: var(--card-accent);
  box-shadow: 11px 11px 0 color-mix(in srgb, var(--card-accent) 32%, transparent);
}

.path-card.active {
  border-color: var(--card-accent);
  box-shadow: 11px 11px 0 color-mix(in srgb, var(--card-accent) 42%, transparent);
}

.path-card-head {
  display: flex;
  align-items: center;
  gap: 0.7rem;
}

.path-icon {
  display: grid;
  place-items: center;
  width: 44px;
  height: 44px;
  flex-shrink: 0;
  border-radius: 6px;
  color: #0f172a;
  background: linear-gradient(135deg, var(--card-accent-dark), var(--card-accent));
}

.path-label {
  margin: 0;
  font-size: 1.15rem;
  font-weight: 700;
}

.path-situation {
  margin: 0;
  color: #cbd5e1;
  font-size: 0.95rem;
  line-height: 1.6;
}

.path-needs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.path-need-chip {
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 0.76rem;
  font-weight: 600;
  color: var(--card-accent-dark);
  border: 2px solid var(--card-accent);
  border-radius: 4px;
  padding: 0.18rem 0.6rem;
}

.path-card-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin-top: auto;
  padding-top: 0.4rem;
}

.path-select svg,
.path-mail svg {
  display: block;
}

.path-select,
.path-mail {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font: inherit;
  font-size: 0.88rem;
  font-weight: 700;
  min-height: 44px;
  padding: 0.55rem 1.15rem;
  border-radius: 8px;
  cursor: pointer;
  text-decoration: none;
  transition:
    background-color 0.2s ease,
    color 0.2s ease,
    border-color 0.2s ease,
    transform 0.2s ease;
}

.path-select {
  color: #f8fafc;
  background: transparent;
  border: 2px solid #475569;
}

.path-select:hover {
  border-color: #22c55e;
  transform: translateY(-1px);
}

.path-card.active .path-select {
  background: var(--card-accent);
  border-color: var(--card-accent);
  color: #0f172a;
}

.path-mail {
  color: #0f172a;
  background: var(--card-accent);
  border: 2px solid var(--card-accent);
}

.path-mail:hover {
  color: #0f172a;
  background: var(--card-accent-dark);
  border-color: var(--card-accent-dark);
}

/* --- Proof strip --- */

.proof-strip {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.5rem 1.3rem;
  margin-top: 1.1rem;
  padding-top: 0.8rem;
  border-top: 1px solid rgba(148, 163, 184, 0.35);
}

.proof-strip-label {
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: #94a3b8;
}

html[dir='rtl'] .proof-strip-label {
  text-transform: none;
  letter-spacing: 0.02em;
}

.proof-link {
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--hero-accent-text);
  text-decoration: none;
  min-height: 44px;
}

.proof-link:hover {
  color: var(--hero-accent-text);
  text-decoration: underline;
  text-underline-offset: 4px;
}

.proof-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #34d399;
  flex-shrink: 0;
}

/* --- Stats + academic row --- */

.hero-meta-row {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  gap: 1rem 2.5rem;
  margin-top: 1.2rem;
}

.hero-stats {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-start;
  gap: 0.85rem;
  list-style: none;
  margin: 0;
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
  color: var(--hero-accent-text);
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
  align-items: center;
  gap: 0.6rem;
  margin: 0;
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
  transition:
    background-color 0.2s ease,
    transform 0.2s ease;
}

.academic-profiles a:hover {
  background: rgba(34, 197, 94, 0.16);
  transform: translateY(-1px);
  color: #f8fafc;
}

.scroll-hint {
  margin: 1.4rem auto 0;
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
  transition:
    background-color 0.2s ease,
    transform 0.2s ease;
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

@media (prefers-reduced-motion: reduce) {
  .marquee {
    display: none;
  }
}
</style>
