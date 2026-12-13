<script setup lang="ts">
import { computed, ref } from 'vue'
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Mousewheel } from 'swiper/modules'
import 'swiper/css'
import SectionShell from './SectionShell.vue'
import {
  formatDateLocalized,
  live,
  type LiveGithubEntry,
  type Project,
} from '../data/resume'
import { useLocale, useResumeContent } from '../i18n'
import type { SwiperLike } from '../lib/swiper-types'

const content = useResumeContent()
const { locale } = useLocale()

function githubRepoName(project: Project): string | null {
  const githubLink = (project.links ?? []).find((link) => link.url.includes('github.com/'))
  if (!githubLink) return null
  const match = githubLink.url.match(/github\.com\/([^/]+)\/([^/?]+)/)
  return match ? match[2] : null
}

function formatDateField(iso: string): string {
  return formatDateLocalized(iso, locale.value) ?? iso
}

const projectEntries = computed(() =>
  content.value.projects.map((project) => {
    const name = githubRepoName(project)
    const githubLive: LiveGithubEntry | undefined = name ? live.githubFor(name) : undefined
    return { project, githubLive }
  }),
)

// Projects are aspects, not airmail: swipe up/down (or wheel/arrows) moves
// between them one at a time inside the fixed stage.
const swiperRef = ref<SwiperLike | null>(null)
const activeProject = ref(0)

function onSwiper(swiper: SwiperLike): void {
  swiperRef.value = swiper
}

function onProjectChange(swiper: SwiperLike): void {
  activeProject.value = swiper.activeIndex
}

function prevProject(): void {
  swiperRef.value?.slidePrev()
}

function nextProject(): void {
  swiperRef.value?.slideNext()
}
</script>

<template>
  <SectionShell id="projects" :title="content.ui.projects">
    <div class="projects-wrap">
      <Swiper
        direction="vertical"
        class="projects-swiper"
        :slides-per-view="1"
        :space-between="14"
        :speed="620"
        :mousewheel="{ forceToAxis: false, releaseOnEdges: true }"
        :modules="[Mousewheel]"
        :observer="true"
        @swiper="onSwiper"
        @slide-change="onProjectChange"
      >
        <SwiperSlide
          v-for="({ project, githubLive }, index) in projectEntries"
          :key="project.title"
          class="project-slide"
        >
          <article
            class="card project-card"
            :class="{ 'project-card--featured': index === 0 }"
            v-tilt
            v-spotlight
          >
            <span class="project-index" aria-hidden="true">{{ String(index + 1).padStart(2, '0') }}</span>
            <div class="card-heading">
              <h3 class="card-title">{{ project.title }}</h3>
              <div v-if="githubLive" class="live-badges">
                <span v-if="githubLive.language" class="live-badge live-badge-language">{{ githubLive.language }}</span>
                <span v-if="githubLive.stars > 0" class="live-badge live-badge-stars">{{ githubLive.stars }} ★</span>
                <span v-if="githubLive.updatedAt" class="live-badge live-badge-updated">{{ content.ui.updated }} {{ formatDateField(githubLive.updatedAt) }}</span>
              </div>
            </div>
            <p class="project-summary">{{ project.summary }}</p>

            <div v-if="project.links && project.links.length" class="project-links">
              <a
                v-for="link in project.links"
                :key="link.url"
                :href="link.url"
                target="_blank"
                rel="noopener noreferrer"
              >{{ link.label }}</a>
            </div>
            <div v-else-if="project.links && project.links.length === 0" class="project-links project-private">
              {{ content.ui.private }}
            </div>

            <ul v-if="project.highlights && project.highlights.length" class="highlight-list">
              <li v-for="highlight in project.highlights" :key="highlight.url">
                <a :href="highlight.url" target="_blank" rel="noopener noreferrer">
                  <strong>{{ highlight.title }}</strong>
                </a>
                <br>
                <small>{{ highlight.description }}</small>
              </li>
            </ul>

            <ul v-if="project.skills.length" class="chip-list">
              <li v-for="skill in project.skills" :key="skill" class="chip">{{ skill }}</li>
            </ul>
          </article>
        </SwiperSlide>
      </Swiper>
      <div class="projects-controls">
        <button type="button" class="project-step" :aria-label="content.ui.slidePrev" @click="prevProject">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m18 15-6-6-6 6" /></svg>
        </button>
        <span class="projects-counter" aria-live="polite">{{ activeProject + 1 }} / {{ projectEntries.length }}</span>
        <button type="button" class="project-step" :aria-label="content.ui.slideNext" @click="nextProject">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
        </button>
      </div>
    </div>
  </SectionShell>
</template>

<style scoped>
.projects-wrap {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 1rem;
  align-items: stretch;
}

.projects-swiper {
  height: clamp(420px, 58svh, 540px);
  width: 100%;
  min-width: 0;
}

.project-slide {
  height: 100%;
}

.project-card {
  position: relative;
  height: 100%;
  margin: 0;
  overflow-y: auto;
  scrollbar-width: none;
  display: flex;
  flex-direction: column;
  padding: 1.4rem 1.6rem;
}

/* Center short project content in its scene; auto margins collapse to 0
   when content is taller than the slide (top stays reachable). */
.project-card > .card-heading {
  margin-block-start: auto;
}

.project-card > .chip-list:last-child {
  margin-block-end: auto;
}

.project-card::-webkit-scrollbar {
  display: none;
}

.project-card--featured .card-title {
  font-size: 1.4rem;
}

@media (min-width: 900px) {
  .project-card--featured .highlight-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 0.4rem 1.75rem;
  }
}

.project-card::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(
    340px circle at var(--mx, 50%) var(--my, 50%),
    color-mix(in srgb, var(--accent) 16%, transparent),
    transparent 65%
  );
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.project-card:hover::before {
  opacity: 1;
}

.project-index {
  position: absolute;
  top: 0.85rem;
  inset-inline-end: 1.3rem;
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 2.6rem;
  font-weight: 700;
  line-height: 1;
  color: var(--accent);
  opacity: 0.14;
  pointer-events: none;
}

.card-heading {
  display: flex;
  align-items: flex-start;
  flex-wrap: wrap;
  gap: 0.4rem;
}

.live-badges {
  display: inline-flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin-inline-start: auto;
}

.live-badge {
  background: var(--chip-bg);
  border: 2px solid var(--border);
  color: var(--text-muted);
  border-radius: 4px;
  font-size: 0.72rem;
  line-height: 1.4;
  padding: 0.1rem 0.55rem;
}

.live-badge-stars {
  color: var(--accent-dark);
}

.project-summary {
  margin: 0;
}

.project-links {
  margin: 0.5rem 0 0;
}

.project-links a {
  margin-inline-end: 1rem;
}

.highlight-list {
  margin: 0.75rem 0 0;
  padding-inline-start: 1.25rem;
}

.highlight-list li {
  margin-bottom: 0.5rem;
}

.projects-controls {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
}

/* Keep clear of the deck's own prev/next arrows at the stage edges. */
@media (min-width: 761px) {
  .projects-wrap {
    padding-inline-end: 3.25rem;
  }
}

.project-step {
  width: 48px;
  height: 48px;
  display: grid;
  place-items: center;
  color: var(--text);
  background: var(--surface);
  border: 2px solid var(--border);
  border-radius: 8px;
  box-shadow: var(--shadow);
  cursor: pointer;
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;
}

.project-step:hover {
  border-color: var(--accent);
  transform: translateY(-2px);
}

.projects-counter {
  font-family: 'JetBrains Mono', Vazirmatn, monospace;
  font-size: 0.85rem;
  font-weight: 700;
  color: var(--text-muted);
  min-width: 4.5ch;
  text-align: center;
}

@media (max-width: 640px) {
  .projects-wrap {
    grid-template-columns: 1fr;
  }

  .projects-controls {
    flex-direction: row;
  }

  .projects-swiper {
    height: min(540px, 68svh);
  }
}
</style>
