<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref, watch } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'
import { useResumeContent } from '../i18n'

const content = useResumeContent()
const prefersReducedMotion = usePreferredReducedMotion()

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
let counterFrame: number | undefined

function animateCounters(): void {
  if (prefersReducedMotion.value || typeof requestAnimationFrame === 'undefined') {
    displayedStats.value = stats.value.map((stat) => stat.value)
    return
  }
  const duration = 1100
  const start = performance.now()
  const step = (now: number): void => {
    const progress = Math.min(1, (now - start) / duration)
    const eased = 1 - Math.pow(1 - progress, 3)
    displayedStats.value = stats.value.map((stat) => Math.round(stat.value * eased))
    if (progress < 1) {
      counterFrame = requestAnimationFrame(step)
    }
  }
  counterFrame = requestAnimationFrame(step)
}

onMounted(() => {
  startTyping()
  animateCounters()
})

onUnmounted(() => {
  stopTyping()
  if (counterFrame !== undefined && typeof cancelAnimationFrame !== 'undefined') {
    cancelAnimationFrame(counterFrame)
  }
})

function scrollToAbout(): void {
  document.getElementById('about')?.scrollIntoView({
    behavior: prefersReducedMotion.value ? 'auto' : 'smooth',
  })
}
</script>

<template>
  <header class="site-header" role="banner">
    <span class="orb orb-1" aria-hidden="true" />
    <span class="orb orb-2" aria-hidden="true" />
    <span class="orb orb-3" aria-hidden="true" />
    <div class="site-header-inner">
      <h1 class="site-header-name">{{ content.profile.name }}</h1>
      <p class="hero-typed" aria-hidden="true">
        <span>{{ typedRole }}</span><span class="typed-caret" />
      </p>
      <p class="site-header-tagline">{{ content.profile.tagline }}</p>
      <p v-if="content.profile.nowFocus" class="now-focus">{{ content.profile.nowFocus }}</p>
      <ul class="hero-stats">
        <li v-for="(stat, index) in stats" :key="stat.label">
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
        class="academic-profiles"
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
      <button type="button" class="scroll-hint" @click="scrollToAbout">
        {{ content.ui.scrollHint }}
        <span class="scroll-hint-chevron" aria-hidden="true">⌄</span>
      </button>
    </div>
  </header>
</template>

<style scoped>
.site-header {
  position: relative;
  overflow: hidden;
  margin: 0 -1.25rem 2.5rem;
  padding: 3.5rem 1.25rem 2.75rem;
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

.site-header-inner {
  position: relative;
  z-index: 1;
}

.orb {
  position: absolute;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 255, 255, 0.35), rgba(255, 255, 255, 0) 70%);
  pointer-events: none;
  animation: orb-float 9s ease-in-out infinite alternate;
}

.orb-1 {
  width: 340px;
  height: 340px;
  top: -120px;
  inset-inline-start: -60px;
}

.orb-2 {
  width: 240px;
  height: 240px;
  bottom: -90px;
  inset-inline-end: 6%;
  animation-delay: -3s;
}

.orb-3 {
  width: 150px;
  height: 150px;
  top: 18%;
  inset-inline-end: 22%;
  animation-delay: -6s;
}

@keyframes orb-float {
  from {
    transform: translate3d(0, 0, 0) scale(1);
  }
  to {
    transform: translate3d(24px, -18px, 0) scale(1.08);
  }
}

.site-header-name {
  margin: 0;
  font-size: clamp(2rem, 5vw, 2.75rem);
  letter-spacing: 0.02em;
  font-weight: 800;
  text-shadow: 0 2px 14px rgba(15, 23, 42, 0.35);
}

:global(html[dir='rtl']) .site-header-name {
  letter-spacing: 0;
}

.hero-typed {
  margin: 0.65rem 0 0;
  min-height: 1.6em;
  font-size: clamp(1.15rem, 2.6vw, 1.5rem);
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
  margin: 0.5rem 0 0;
  font-size: 1.05rem;
  opacity: 0.92;
}

.now-focus {
  margin: 0.75rem auto 0;
  max-width: 44ch;
  font-size: 0.95rem;
  line-height: 1.4;
  color: #dbeafe;
  opacity: 0.9;
}

.hero-stats {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.75rem 2.25rem;
  list-style: none;
  margin: 1.5rem 0 0;
  padding: 0;
}

.hero-stats li {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
}

.hero-stats strong {
  font-size: 1.65rem;
  font-weight: 800;
  line-height: 1.1;
  text-shadow: 0 1px 8px rgba(15, 23, 42, 0.3);
}

.hero-stat-visual {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.1rem;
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
  margin: 1.25rem 0 0;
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
  margin-top: 1.75rem;
  font: inherit;
  font-size: 0.9rem;
  color: #dbeafe;
  background: rgba(255, 255, 255, 0.12);
  border: 1px solid rgba(255, 255, 255, 0.35);
  border-radius: 999px;
  padding: 0.45rem 1.15rem;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  transition: background-color 0.2s ease, transform 0.2s ease;
}

.scroll-hint:hover {
  background: rgba(255, 255, 255, 0.22);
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
</style>
