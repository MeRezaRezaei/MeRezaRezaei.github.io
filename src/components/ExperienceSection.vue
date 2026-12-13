<script setup lang="ts">
import { onMounted, onUnmounted, ref } from 'vue'
import { usePreferredReducedMotion } from '@vueuse/core'
import gsap from 'gsap'
import SectionShell from './SectionShell.vue'
import EntryCard from './EntryCard.vue'
import { useResumeContent } from '../i18n'
import { ensureGsapPlugins } from '../lib/gsap'

const content = useResumeContent()
const prefersReducedMotion = usePreferredReducedMotion()
const rootRef = ref<HTMLElement | null>(null)
let timelineContext: gsap.Context | undefined

onMounted(() => {
  if (!rootRef.value || prefersReducedMotion.value) return
  ensureGsapPlugins()
  try {
    timelineContext = gsap.context(() => {
      gsap.fromTo(
        '.timeline-rail-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline',
            start: 'top 78%',
            end: 'bottom 45%',
            scrub: true,
          },
        },
      )
    }, rootRef.value)
  } catch {
    timelineContext = undefined
  }
})

onUnmounted(() => {
  timelineContext?.revert()
})
</script>

<template>
  <SectionShell id="experience" index="07" :title="content.ui.experience" :question="content.ui.qExperience">
    <div ref="rootRef" class="timeline">
      <span class="timeline-rail" aria-hidden="true"><span class="timeline-rail-fill" /></span>
      <EntryCard
        v-for="job in content.experience"
        :key="job.role"
        class="timeline-card"
        :title="job.role"
        :meta="[job.company, job.period].filter(Boolean).join(' | ')"
        :description="job.description"
      />
    </div>
  </SectionShell>
</template>

<style scoped>
.timeline {
  position: relative;
  padding-inline-start: 2rem;
}

.timeline-rail {
  position: absolute;
  top: 6px;
  bottom: 6px;
  inset-inline-start: 8px;
  width: 3px;
  border-radius: 999px;
  background: var(--border);
  overflow: hidden;
}

.timeline-rail-fill {
  display: block;
  width: 100%;
  height: 100%;
  background: linear-gradient(180deg, var(--accent-dark), var(--accent), #38bdf8);
  transform-origin: top center;
}

.timeline-card {
  position: relative;
}

.timeline-card::before {
  content: '';
  position: absolute;
  inset-inline-start: calc(-2rem + 3px);
  top: 24px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background: var(--accent);
  box-shadow:
    0 0 0 4px var(--bg),
    0 0 0 6px var(--accent);
}
</style>
