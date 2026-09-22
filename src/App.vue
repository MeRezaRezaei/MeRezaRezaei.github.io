<script setup lang="ts">
import SiteHeader from './components/SiteHeader.vue'
import AboutSection from './components/AboutSection.vue'
import SkillsSection from './components/SkillsSection.vue'
import ProjectsSection from './components/ProjectsSection.vue'
import GitHubActivity from './components/GitHubActivity.vue'
import ResearchSection from './components/ResearchSection.vue'
import ExperienceSection from './components/ExperienceSection.vue'
import EducationSection from './components/EducationSection.vue'
import LanguagesSection from './components/LanguagesSection.vue'
import SiteFooter from './components/SiteFooter.vue'
</script>

<template>
  <div class="container">
    <a class="skip-link" href="#main-content">Skip to main content</a>
    <SiteHeader />
    <main id="main-content">
      <AboutSection />
      <SkillsSection />
      <ProjectsSection />
      <GitHubActivity />
      <ResearchSection />
      <ExperienceSection />
      <EducationSection />
      <LanguagesSection />
    </main>
    <SiteFooter />
  </div>
</template>