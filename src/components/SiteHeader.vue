<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'
import gsap from 'gsap'
import ParticleField from './ParticleField.vue'
import { useLocale, useResumeContent } from '../i18n'
import { ensureGsapPlugins } from '../lib/gsap'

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
        delay: 0.85 + index * 0.12,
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

// ---- GSAP entrance + parallax --------------------------------------------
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
        '.hero-stat',
        { y: 18, opacity: 0, scale: 0.92 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: 'back.out(2)', stagger: 0.1, delay: 0.8 },
      )
      // Gentle perpetual float for the glow orbs (transform owned by GSAP)
      gsap.to('.orb-1', { y: 22, x: 14, duration: 5, ease: 'sine.inOut', repeat: -1, yoyo: true })
      gsap.to('.orb-2', { y: -18, x: -12, duration: 6.5, ease: 'sine.inOut', repeat: -1, yoyo: true })
      gsap.to('.orb-3', { y: 14, duration: 4, ease: 'sine.inOut', repeat: -1, yoyo: true })
      // Scroll parallax: particles drift slower, hero content lifts away
      gsap.to('.particle-wrap', {
        yPercent: 18,
        ease: 'none',
        scrollTrigger: { trigger: '.site-header', start: 'top top', end: 'bottom top', scrub: true },
      })
      gsap.to('.site-header-inner', {
        y: -48,
        opacity: 0.3,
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
  heroContext?.revert()
})

function scrollToAbout(): void {
  document.getElementById('about')?.scrollIntoView({
    behavior: prefersReducedMotion.value ? 'auto' : 'smooth',
  })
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
      <h1 class="site-header-name"><span v-for="(token, index) in nameTokens" :key="index" :class="{ 'hero-char': token.animated }">{{ token.text }}</span></h1>
      <p class="hero-typed hero-fade" aria-hidden="true">
        <span>{{ typedRole }}</span><span class="typed-caret" />
      </p>
      <p class="site-header-tagline hero-fade">{{ content.profile.tagline }}</p>
      <p v-if="content.profile.nowFocus" class="now-focus hero-fade">{{ content.profile.nowFocus }}</p>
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
      <button type="button" class="scroll-hint hero-fade" @click="scrollToAbout">
        {{ content.ui.scrollHint }}
        <span class="scroll-hint-chevron" aria-hidden="true">⌄</span>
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
  padding: 6rem 1.25rem 7.5rem;
  min-height: clamp(560px, 88vh, 780px);
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, var(--accent-dark), var(--accent) 55%, #2563eb, #0ea5e9);
  background-size: 220% 220%;
  color: #fff;
  text-align: center;
  animation: hero-gradient-shift 14s ease-in-out infinite alternate;
}

@keyframes hero-gradient-shift {
  0% {
    background-position: 0% 40%;
  }
  100% {
    background-position: 90% 60%;
  }
}

.particle-wrap {
  position: absolute;
  inset: 0;
}

.site-header-inner {
  position: relative;
  z-index: 1;
  width: 100%;
}

.orb {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0) 70%);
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

.site-header-name {
  margin: 0;
  font-size: clamp(2.6rem, 7vw, 4.3rem);
  font-weight: 800;
  letter-spacing: 0.02em;
  line-height: 1.08;
  text-shadow: 0 3px 18px rgba(15, 23, 42, 0.4);
  perspective: 600px;
}

.hero-char {
  display: inline-block;
  will-change: transform, opacity;
}

:global(html[dir='rtl']) .site-header-name {
  letter-spacing: 0;
}

.hero-typed {
  margin: 0.8rem 0 0;
  min-height: 1.6em;
  font-size: clamp(1.3rem, 3vw, 1.8rem);
  font-weight: 700;
  color: #dbeafe;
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
  margin: 0.85rem auto 0;
  max-width: 46ch;
  font-size: 0.98rem;
  line-height: 1.5;
  color: #dbeafe;
  opacity: 0.92;
}

.hero-stats {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.85rem;
  list-style: none;
  margin: 1.8rem 0 0;
  padding: 0;
}

.hero-stat {
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.28);
  border-radius: 16px;
  padding: 0.7rem 1.4rem;
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.hero-stat-visual {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
}

.hero-stats strong {
  font-size: 1.8rem;
  font-weight: 800;
  line-height: 1.1;
  text-shadow: 0 1px 8px rgba(15, 23, 42, 0.3);
}

.hero-stat-label {
  font-size: 0.82rem;
  color: #dbeafe;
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
  justify-content: center;
  gap: 1rem;
  margin: 1.4rem 0 0;
}

.academic-profiles a {
  color: #fff;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.academic-profiles a:hover {
  color: #dbeafe;
}

.scroll-hint {
  margin-top: 1.9rem;
  font: inherit;
  font-size: 0.9rem;
  color: #dbeafe;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  padding: 0.5rem 1.25rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.scroll-hint:hover {
  background: rgba(255, 255, 255, 0.24);
  transform: translateY(2px);
}

.scroll-hint-chevron {
  display: inline-block;
  animation: chevron-bounce 1.8s ease-in-out infinite;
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
  color: rgba(219, 234, 254, 0.85);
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
