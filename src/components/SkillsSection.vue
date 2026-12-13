<script setup lang="ts">
import { computed, onMounted, onUnmounted, ref } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'
import gsap from 'gsap'
import SectionShell from './SectionShell.vue'
import { useResumeContent } from '../i18n'
import type { SkillGroup } from '../i18n/types'
import { ensureGsapPlugins } from '../lib/gsap'

const svgAttrs =
  'width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'
const groupIcons = [
  `<svg ${svgAttrs}><polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" /></svg>`,
  `<svg ${svgAttrs}><line x1="18" y1="20" x2="18" y2="10" /><line x1="12" y1="20" x2="12" y2="4" /><line x1="6" y1="20" x2="6" y2="14" /></svg>`,
  `<svg ${svgAttrs}><rect x="2" y="2" width="20" height="8" rx="2" /><rect x="2" y="14" width="20" height="8" rx="2" /><line x1="6" y1="6" x2="6.01" y2="6" /><line x1="6" y1="18" x2="6.01" y2="18" /></svg>`,
]

function iconFor(group: SkillGroup): string {
  const index = content.value.skillGroups.indexOf(group)
  return groupIcons[Math.max(0, index) % groupIcons.length]
}

const content = useResumeContent()
const prefersReducedMotion = usePreferredReducedMotion()
const rootRef = ref<HTMLElement | null>(null)
let barContext: gsap.Context | undefined

const activeGroup = ref<string | null>(null)

const tabs = computed(() => [
  { value: null as string | null, label: content.value.ui.allSkills },
  ...content.value.skillGroups.map((group) => ({ value: group.title as string | null, label: group.title })),
])

const visibleGroups = computed(() =>
  activeGroup.value
    ? content.value.skillGroups.filter((group) => group.title === activeGroup.value)
    : content.value.skillGroups,
)

function chipDelay(groupIndex: number, skillIndex: number): string {
  return `${groupIndex * 140 + skillIndex * 40}ms`
}

onMounted(() => {
  if (!rootRef.value || prefersReducedMotion.value) return
  ensureGsapPlugins()
  try {
    barContext = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.skill-bar-fill').forEach((fill) => {
        gsap.fromTo(
          fill,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: fill, start: 'top 92%', once: true },
          },
        )
      })
    }, rootRef.value)
  } catch {
    barContext = undefined
  }
})

onUnmounted(() => {
  barContext?.revert()
})
</script>

<template>
  <SectionShell id="skills" index="02" :title="content.ui.skills">
    <div ref="rootRef">
      <p class="skills-lead">{{ content.ui.skillsLead }}</p>
      <div class="skill-tabs" role="group" :aria-label="content.ui.skills">
        <button
          v-for="tab in tabs"
          :key="tab.label"
          type="button"
          class="skill-tab"
          :class="{ active: activeGroup === tab.value }"
          :aria-pressed="activeGroup === tab.value"
          @click="activeGroup = tab.value"
        >
          {{ tab.label }}
        </button>
      </div>
      <div class="skill-grid">
        <div
          v-for="(group, groupIndex) in visibleGroups"
          :key="group.title"
          class="skill-group"
          v-reveal="groupIndex * 90"
        >
          <div class="panel-head">
            <span class="panel-icon" aria-hidden="true" v-html="iconFor(group)" />
            <h3>{{ group.title }}</h3>
          </div>
          <span class="skill-bar" aria-hidden="true"><span class="skill-bar-fill" /></span>
          <ul class="skill-list">
            <li
              v-for="(skill, skillIndex) in group.skills"
              :key="skill.name"
              :class="skill.detail ? 'skill-featured' : 'skill-item'"
              :style="{ animationDelay: chipDelay(groupIndex, skillIndex) }"
            >
              <template v-if="skill.detail">
                <strong>{{ skill.name }}</strong>: {{ skill.detail }}
              </template>
              <template v-else>{{ skill.name }}</template>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </SectionShell>
</template>

<style scoped>
.skills-lead {
  margin: 0 0 1.1rem;
  color: var(--text-muted);
  font-size: 1.02rem;
  max-width: 62ch;
}

.skill-tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.4rem;
}

.skill-tab {
  font: inherit;
  font-size: 0.88rem;
  font-weight: 600;
  color: var(--text-muted);
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 999px;
  padding: 0.4rem 1.05rem;
  cursor: pointer;
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease,
    transform 0.2s ease;
}

.skill-tab:hover {
  transform: translateY(-1px);
  color: var(--accent-dark);
  border-color: var(--accent);
}

.skill-tab.active {
  color: #fff;
  background: linear-gradient(135deg, var(--accent-dark), var(--accent));
  border-color: transparent;
  box-shadow: 0 6px 16px rgba(29, 78, 216, 0.32);
}

.skill-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem;
}

.skill-group {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: var(--radius);
  box-shadow: var(--shadow);
  padding: 1.25rem 1.5rem;
  transition: transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease,
    opacity 0.7s ease;
}

.skill-group:hover {
  transform: translateY(-4px);
  border-color: var(--accent);
  box-shadow: 0 10px 24px rgba(15, 23, 42, 0.14);
}

.panel-head {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  margin-bottom: 0.55rem;
}

.panel-icon {
  width: 38px;
  height: 38px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
  border-radius: 11px;
  color: #fff;
  background: linear-gradient(135deg, var(--accent-dark), var(--accent));
  box-shadow: 0 6px 14px rgba(29, 78, 216, 0.35);
}

.skill-group h3 {
  font-size: 1.12rem;
  color: var(--accent-dark);
  margin: 0;
}

.skill-bar {
  display: block;
  height: 4px;
  border-radius: 999px;
  background: var(--border);
  overflow: hidden;
  margin-bottom: 0.9rem;
}

.skill-bar-fill {
  display: block;
  height: 100%;
  width: 100%;
  border-radius: inherit;
  background: linear-gradient(90deg, var(--accent-dark), var(--accent), #38bdf8);
  transform-origin: left center;
}

:global(html[dir='rtl']) .skill-bar-fill {
  transform-origin: right center;
}

.skill-list {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem;
  list-style: none;
  margin: 0;
  padding: 0;
}

.skill-item {
  background: var(--chip-bg);
  border: 1px solid var(--border);
  color: var(--accent-dark);
  border-radius: 999px;
  font-size: 0.84rem;
  padding: 0.22rem 0.7rem;
  max-width: 100%;
  animation: chip-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) backwards;
  transition: transform 0.2s ease, background-color 0.2s ease, color 0.2s ease;
}

.skill-item:hover {
  transform: translateY(-2px);
  background: var(--accent);
  color: #fff;
}

.skill-featured {
  flex-basis: 100%;
  font-size: 0.9rem;
  border-inline-start: 3px solid var(--accent);
  padding-inline-start: 0.7rem;
  animation: chip-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) backwards;
}

@keyframes chip-in {
  from {
    opacity: 0;
    transform: translateY(10px) scale(0.94);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
</style>
