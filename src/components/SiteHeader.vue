<script setup lang="ts">
import { academicProfiles, profile } from '../data/resume'
</script>

<template>
  <header class="site-header" role="banner">
    <h1 class="site-header-name">{{ profile.name }}</h1>
    <p class="site-header-tagline">{{ profile.tagline }}</p>
    <p v-if="profile.nowFocus" class="now-focus">{{ profile.nowFocus }}</p>
    <nav v-if="academicProfiles.length" aria-label="Academic profiles" class="academic-profiles">
      <a
        v-for="entry in academicProfiles"
        :key="entry.url"
        :href="entry.url"
        target="_blank"
        rel="noopener noreferrer"
      >
        {{ entry.label }}
      </a>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  margin: 0 -1.25rem 2.5rem;
  padding: 3rem 1.25rem 2.5rem;
  background: linear-gradient(135deg, var(--accent-dark), var(--accent) 70%, #3b82f6);
  color: #fff;
  text-align: center;
}

.site-header-name {
  margin: 0;
  font-size: clamp(2rem, 5vw, 2.75rem);
  letter-spacing: 0.02em;
}

.site-header-tagline {
  margin: 0.5rem 0 0;
  font-size: 1.05rem;
  opacity: 0.9;
}

.now-focus {
  margin: 0.75rem auto 0;
  max-width: 44ch;
  font-size: 0.95rem;
  line-height: 1.4;
  color: #dbeafe;
  opacity: 0.85;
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
</style>