<script setup lang="ts">
import { onMounted, onUnmounted } from 'vue'
import SiteNav from './components/SiteNav.vue'
import SiteHeader from './components/SiteHeader.vue'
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
import { destroySmoothScroll, initSmoothScroll } from './lib/scroll'

const content = useResumeContent()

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
    <SiteNav />
    <SiteHeader />
    <main id="main-content">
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
</template>
