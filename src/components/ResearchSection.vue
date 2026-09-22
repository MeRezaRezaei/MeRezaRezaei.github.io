<script setup lang="ts">
import SectionShell from './SectionShell.vue'
import { live, projects, research } from '../data/resume'

interface MysqlRow {
  id: number
  title: string
  url: string
}

function bugIdFromUrl(url: string): number {
  const match = url.match(/[?&]id=(\d+)/)
  return match ? Number(match[1]) : 0
}

const mysqlRows: MysqlRow[] = (projects[0]?.highlights ?? []).map((highlight) => ({
  id: bugIdFromUrl(highlight.url),
  title: highlight.title.replace(/\s*\(Verified\)\s*$/, ''),
  url: highlight.url,
}))

function mysqlLive(id: number) {
  return live.mysqlFor(id)
}
</script>

<template>
  <SectionShell id="research" title="Research and Publications">
    <article v-for="paper in research" :key="paper.title" class="card">
      <h3 class="card-title">{{ paper.title }}</h3>
      <p class="meta">{{ paper.period }}</p>
      <p class="research-description">{{ paper.description }}</p>
      <p class="research-repository">
        <strong>Repository:</strong> {{ paper.repository }}<br>
        <strong>DOI:</strong>
        <a :href="paper.doiUrl" target="_blank" rel="noopener noreferrer">{{ paper.doiUrl }}</a>
      </p>
    </article>

    <div class="mysql-block">
      <h3 class="mysql-block-title">MySQL Bug Reports</h3>
      <article v-for="row in mysqlRows" :key="row.id" :data-bug-id="row.id" class="card mysql-card">
        <h4 class="card-title mysql-title">{{ row.title }}</h4>
        <p class="mysql-status-line">
          <span v-if="mysqlLive(row.id)" class="mysql-live-status">
            Status: {{ mysqlLive(row.id)?.status }} — live
          </span>
          <span v-else class="mysql-static-status">Status: Verified</span>
          <span
            v-if="mysqlLive(row.id)"
            class="mysql-fetched"
            title="Data fetched from bugs.mysql.com"
          >fetched {{ live.fetchedAtFormatted }}</span>
        </p>
        <a :href="row.url" target="_blank" rel="noopener noreferrer">bugs.mysql.com #{{ row.id }}</a>
      </article>
    </div>
  </SectionShell>
</template>

<style scoped>
.mysql-block {
  margin-top: 0.5rem;
}

.mysql-block-title {
  font-size: 1.05rem;
  margin: 0 0 1rem;
  padding-bottom: 0.4rem;
  border-bottom: 2px solid var(--border);
}

.mysql-title {
  margin-bottom: 0.35rem;
}

.mysql-status-line {
  margin: 0 0 0.5rem;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.mysql-live-status {
  background: var(--chip-bg);
  border: 1px solid var(--border);
  color: var(--accent-dark);
  border-radius: 999px;
  font-size: 0.78rem;
  padding: 0.15rem 0.65rem;
}

.mysql-static-status {
  background: var(--chip-bg);
  border: 1px solid var(--border);
  color: var(--accent-dark);
  border-radius: 999px;
  font-size: 0.78rem;
  padding: 0.15rem 0.65rem;
}

.mysql-fetched {
  color: var(--text-muted);
  font-size: 0.78rem;
}

.research-description {
  margin: 0 0 0.5rem;
}

.research-repository {
  margin: 0;
}
</style>