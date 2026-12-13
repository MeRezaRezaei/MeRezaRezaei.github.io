<script setup lang="ts">
import { computed } from 'vue'
import { useWindowScroll } from '@vueuse/core'
import { useLocale, useResumeContent } from '../i18n'
import { scrollToId } from '../lib/scroll'

const content = useResumeContent()
const { locale, toggleLocale } = useLocale()
const { y: scrollY } = useWindowScroll()
const progress = computed(() => {
  if (typeof document === 'undefined') return 0
  const max = document.documentElement.scrollHeight - window.innerHeight
  if (!Number.isFinite(max) || max <= 0) return 0
  return Math.min(1, Math.max(0, scrollY.value / max))
})

const navLinks = computed(() => [
  { href: '#paths', label: content.value.ui.navPaths },
  { href: '#about', label: content.value.ui.navAbout },
  { href: '#skills', label: content.value.ui.navSkills },
  { href: '#projects', label: content.value.ui.navProjects },
  { href: '#research', label: content.value.ui.navResearch },
  { href: '#experience', label: content.value.ui.navExperience },
  { href: '#education', label: content.value.ui.navEducation },
])

const switchLabel = computed(() =>
  locale.value === 'en' ? content.value.ui.switchToFa : content.value.ui.switchToEn,
)

function onNavClick(event: MouseEvent, href: string): void {
  if (scrollToId(href.slice(1))) {
    event.preventDefault()
  }
}
</script>

<template>
  <div class="site-nav">
    <nav class="site-nav-inner" aria-label="Primary">
      <a class="site-nav-brand" href="#top" @click="onNavClick($event, '#top')"><span class="brand-mark" aria-hidden="true">RR</span>{{ content.profile.name }}</a>
      <ul class="site-nav-links">
        <li v-for="link in navLinks" :key="link.href">
          <a :href="link.href" @click="onNavClick($event, link.href)">{{ link.label }}</a>
        </li>
      </ul>
      <button
        type="button"
        class="locale-toggle"
        :aria-label="content.ui.languageLabel"
        :aria-pressed="locale === 'fa'"
        @click="toggleLocale"
      >
        {{ switchLabel }}
      </button>
    </nav>
    <div
      class="scroll-progress"
      :style="{
        transform: `scaleX(${progress})`,
        transformOrigin: locale === 'fa' ? 'right' : 'left',
      }"
      aria-hidden="true"
    />
  </div>
</template>

<style scoped>
.site-nav {
  position: sticky;
  top: 0;
  z-index: 50;
  margin: 0 -1.25rem;
  background: color-mix(in srgb, var(--surface) 82%, transparent);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid var(--border);
}

.site-nav-inner {
  display: flex;
  align-items: center;
  gap: 1rem;
  max-width: 1180px;
  margin: 0 auto;
  padding: 0.55rem 1.25rem;
}

.site-nav-brand {
  font-weight: 700;
  color: var(--text);
  text-decoration: none;
  white-space: nowrap;
  display: inline-flex;
  align-items: center;
  gap: 0.55rem;
  min-height: 44px;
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
}

.site-nav-links {
  display: flex;
  gap: 0.25rem;
  list-style: none;
  margin: 0;
  padding: 0;
  overflow-x: auto;
  scrollbar-width: none;
}

.site-nav-links::-webkit-scrollbar {
  display: none;
}

.site-nav-links a {
  color: var(--text-muted);
  text-decoration: none;
  font-size: 0.9rem;
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0.65rem 0.9rem;
  border-radius: 6px;
  white-space: nowrap;
  transition: color 0.2s ease, background-color 0.2s ease;
}

.site-nav-links a:hover {
  color: var(--accent-dark);
  background: var(--chip-bg);
}

.locale-toggle {
  margin-inline-start: auto;
  flex-shrink: 0;
  font: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--on-accent);
  background: var(--accent);
  border: 2px solid var(--accent);
  border-radius: 8px;
  padding: 0.65rem 1.3rem;
  min-height: 44px;
  cursor: pointer;
  box-shadow: var(--shadow);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.locale-toggle:hover {
  transform: translate(-2px, -2px);
  box-shadow: var(--shadow-lift);
  color: var(--on-accent);
}

.scroll-progress {
  height: 3px;
  background: var(--accent);
  transform: scaleX(0);
}

@media (max-width: 640px) {
  .site-nav-links {
    display: none;
  }
}
</style>
