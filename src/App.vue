<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import GatewayView from './components/GatewayView.vue'
import WorldView from './components/WorldView.vue'
import SiteNav from './components/SiteNav.vue'
import SiteHeader from './components/SiteHeader.vue'
import SiteMap from './components/SiteMap.vue'
import CriteriaPaths from './components/CriteriaPaths.vue'
import AboutSection from './components/AboutSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import GitHubActivity from './components/GitHubActivity.vue'
import EvidenceSection from './components/EvidenceSection.vue'
import ResearchSection from './components/ResearchSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import EducationSection from './components/EducationSection.vue'
import LanguagesSection from './components/LanguagesSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useResumeContent } from './i18n'
import { destroySmoothScroll, initSmoothScroll, scrollToId } from './lib/scroll'
import { usePersona } from './lib/persona'
import { ensureGsapPlugins } from './lib/gsap'

const content = useResumeContent()
const { activeCriterion } = usePersona()

type AppView = 'gateway' | 'world' | 'resume'
// Returning visitors who already chose a world skip the gateway.
const view = ref<AppView>(activeCriterion.value ? 'world' : 'gateway')

watch(activeCriterion, (criterion) => {
  if (!criterion && view.value === 'world') view.value = 'gateway'
})

function enterWorld(): void {
  view.value = 'world'
}

function openResume(): void {
  view.value = 'resume'
  nextTick(() => {
    scrollToId('top')
    try {
      ensureGsapPlugins()
      ScrollTrigger.refresh()
    } catch {
      // ScrollTrigger measurements settle on resize/scroll in gsap itself.
    }
  })
}

onMounted(() => {
  initSmoothScroll()
})

onUnmounted(() => {
  destroySmoothScroll()
})
</script>

<template>
  <div id="top" class="container">
    <a class="skip-link" href="#main-content">{{ content.ui.skipToContent }}</a>
    <GatewayView v-if="view === 'gateway'" @enter="enterWorld" />
    <WorldView v-else-if="view === 'world'" @back="view = 'gateway'" @resume="openResume" />
    <div v-show="view === 'resume'" class="view-resume">
      <SiteNav />
      <SiteHeader />
      <main id="main-content">
        <SiteMap />
        <CriteriaPaths />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <GitHubActivity />
        <EvidenceSection />
        <ResearchSection />
        <ExperienceSection />
        <EducationSection />
        <LanguagesSection />
      </main>
      <SiteFooter />
    </div>
  </div>
</template>
