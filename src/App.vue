<script setup lang="ts">
import { nextTick, onBeforeUnmount, onMounted, onUnmounted, ref, watch, type Component } from 'vue'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SwiperSlide } from 'swiper/vue'
import GatewayView from './components/GatewayView.vue'
import WorldView from './components/WorldView.vue'
import SlideDeck from './components/SlideDeck.vue'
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
import { RESUME_STRUCTURE } from './dto/structure'
import { destroySmoothScroll, initSmoothScroll, scrollToId } from './lib/scroll'
import { ensureGsapPlugins } from './lib/gsap'
import { setCriterion, setPersona, usePersona } from './lib/persona'

const content = useResumeContent()
const { activeCriterion } = usePersona()

type AppView = 'gateway' | 'world' | 'resume'

interface ParsedRoute {
  view: AppView
  slideId?: string
}

// Hash routing (deep linking + predictable Back, per ui-ux-pro-max):
//   #/            gateway        #/it · #/economy   world
//   #/resume      deck start     #/resume/<slide>   specific scene
function parseHash(): ParsedRoute {
  const raw = window.location.hash.replace(/^#\/?/, '')
  if (raw === 'it' || raw === 'economy') {
    setCriterion(raw)
    if (raw === 'economy') setPersona('economics')
    return { view: 'world' }
  }
  if (raw === 'resume') return { view: 'resume' }
  if (raw.startsWith('resume/')) return { view: 'resume', slideId: raw.slice('resume/'.length) }
  // Returning visitors who already chose a world skip the gateway.
  return { view: activeCriterion.value ? 'world' : 'gateway' }
}

function slideIndexForId(slideId: string | undefined): number {
  if (!slideId) return 0
  if (slideId === 'top') return 0
  if (slideId === 'map') return 1
  if (slideId === 'paths') return 2
  if (slideId === 'contact') return RESUME_STRUCTURE.length + 3
  const index = RESUME_STRUCTURE.findIndex((section) => section.id === slideId)
  return index >= 0 ? index + 3 : 0
}

const initialRoute = parseHash()
const view = ref<AppView>(initialRoute.view)
const initialSlideIndex = slideIndexForId(initialRoute.slideId)

function pushHash(path: string): void {
  if (window.location.hash === path) return
  try {
    window.history.pushState(null, '', path)
  } catch {
    // History unavailable (non-browser runtime) — state still switches.
  }
}

function replaceHash(path: string): void {
  if (window.location.hash === path) return
  try {
    window.history.replaceState(null, '', path)
  } catch {
    // History unavailable (non-browser runtime) — state still switches.
  }
}

watch(activeCriterion, (criterion) => {
  if (!criterion && view.value === 'world') view.value = 'gateway'
})

// The resume is a fixed-size stage: no page scroll (deck swaps instead).
watch(
  view,
  (current) => {
    document.documentElement.dataset.view = current
    if (current === 'resume') destroySmoothScroll()
    else initSmoothScroll()
  },
  { immediate: true },
)

function enterWorld(): void {
  view.value = 'world'
  pushHash(`#/${activeCriterion.value ?? 'it'}`)
}

function backToGateway(): void {
  view.value = 'gateway'
  pushHash('#/')
}

function onDeckSlideChange(payload: { slideId: string }): void {
  if (payload.slideId) replaceHash(`#/resume/${payload.slideId}`)
}

function onHashChange(): void {
  const route = parseHash()
  view.value = route.view
  if (route.view === 'resume' && route.slideId) {
    const slideId = route.slideId
    nextTick(() => scrollToId(slideId))
  }
}

function openProof(): void {
  view.value = 'resume'
  pushHash('#/resume/evidence')
  nextTick(() => {
    scrollToId('evidence')
    try {
      ensureGsapPlugins()
      ScrollTrigger.refresh()
    } catch {
      // Settled by Swiper's observer on visibility change.
    }
  })
}

function openResume(): void {
  view.value = 'resume'
  pushHash('#/resume')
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

// DTO-driven rendering: the resume deck walks RESUME_STRUCTURE (the
// language-free contract in src/dto/structure.ts) and maps each section
// kind to its component. Adding/reordering screens is a structure edit.
const slideComponents: Record<string, Component> = {
  about: AboutSection,
  skills: SkillsSection,
  projects: ProjectsSection,
  'github-activity': GitHubActivity,
  evidence: EvidenceSection,
  research: ResearchSection,
  experience: ExperienceSection,
  education: EducationSection,
  languages: LanguagesSection,
}

onMounted(() => {
  initSmoothScroll()
  window.addEventListener('hashchange', onHashChange)
})

onBeforeUnmount(() => {
  window.removeEventListener('hashchange', onHashChange)
})

onUnmounted(() => {
  destroySmoothScroll()
})
</script>

<template>
  <div id="top" class="container">
    <a class="skip-link" href="#main-content">{{ content.ui.skipToContent }}</a>
    <GatewayView v-if="view === 'gateway'" @enter="enterWorld" @resume="openResume" @proof="openProof" />
    <WorldView v-else-if="view === 'world'" @back="backToGateway" @resume="openResume" />
    <div v-show="view === 'resume'" class="view-resume">
      <SiteNav />
      <SlideDeck
        id="main-content"
        :active="view === 'resume'"
        :slide-count="RESUME_STRUCTURE.length + 4"
        :initial-index="initialSlideIndex"
        @slide-change="onDeckSlideChange"
      >
        <SwiperSlide class="slide" data-slide-id="top">
          <div class="slide-scroll">
            <SiteHeader />
          </div>
        </SwiperSlide>
        <SwiperSlide class="slide" data-slide-id="map">
          <div class="slide-scroll">
            <SiteMap />
          </div>
        </SwiperSlide>
        <SwiperSlide class="slide" data-slide-id="paths">
          <div class="slide-scroll">
            <CriteriaPaths />
          </div>
        </SwiperSlide>
        <SwiperSlide
          v-for="section in RESUME_STRUCTURE"
          :key="section.id"
          class="slide"
          :data-slide-id="section.id"
        >
          <div class="slide-scroll">
            <component :is="slideComponents[section.kind]" />
          </div>
        </SwiperSlide>
        <SwiperSlide class="slide" data-slide-id="contact">
          <div class="slide-scroll">
            <SiteFooter />
          </div>
        </SwiperSlide>
      </SlideDeck>
    </div>
  </div>
</template>
