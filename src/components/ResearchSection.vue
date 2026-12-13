<script setup lang="ts">
import { computed } from 'vue'
import SectionShell from './SectionShell.vue'
import { formatDateLocalized, live, mysqlReporterUrl } from '../data/resume'
import { useLocale, useResumeContent } from '../i18n'

const content = useResumeContent()
const { locale } = useLocale()

interface MysqlRow {
  id: number
  title: string
  url: string
}

function bugIdFromUrl(url: string): number {
  const match = url.match(/[?&]id=(\d+)/)
  return match ? Number(match[1]) : 0
}

const mysqlRows = computed<MysqlRow[]>(() =>
  (content.value.projects[0]?.highlights ?? []).map((highlight) => ({
    id: bugIdFromUrl(highlight.url),
    title: highlight.title.replace(/\s*(\(Verified\)|\(تأییدشده\))\s*$/, ''),
    url: highlight.url,
  })),
)

function mysqlLive(id: number) {
  return live.mysqlFor(id)
}

const fetchedLabel = computed(() => {
  const formatted = live.fetchedAtFormatted
  if (!formatted) return null
  return `${content.value.ui.fetchedPrefix} ${formatDateLocalized(formatted, locale.value) ?? formatted}`
})

const reporter = mysqlReporterUrl()
</script>

<template>
  <SectionShell id="research" :title="content.ui.research">
    <article
      v-for="paper in content.research"
      :key="paper.title"
      class="card research-featured"
      v-reveal
    >
      <h3 class="card-title">{{ paper.title }}</h3>
      <p class="meta">{{ paper.period }}</p>
      <p class="research-description">{{ paper.description }}</p>
      <p class="research-repository">
        <strong>{{ content.ui.repositoryLabel }}:</strong> {{ paper.repository }}<br>
        <strong>{{ content.ui.doiLabel }}:</strong>
        <a :href="paper.doiUrl" target="_blank" rel="noopener noreferrer">{{ paper.doiUrl }}</a>
      </p>
    </article>

    <div class="mysql-block">
      <h3 class="mysql-block-title">
        {{ content.ui.mysqlReports }}
        <a
          v-if="reporter"
          class="mysql-reporter-link"
          :href="reporter"
          target="_blank"
          rel="noopener noreferrer"
        >{{ content.ui.allReports }}</a>
      </h3>
      <div class="mysql-grid">
      <article
        v-for="(row, index) in mysqlRows"
        :key="row.id"
        :data-bug-id="row.id"
        class="card mysql-card"
        v-reveal="Math.min(index * 70, 350)"
      >
        <h4 class="card-title mysql-title">{{ row.title }}</h4>
        <p class="mysql-status-line">
          <span v-if="mysqlLive(row.id)" class="mysql-live-status">
            {{ content.ui.statusLabel }}: {{ mysqlLive(row.id)?.status }}{{ content.ui.liveSuffix }}
          </span>
          <span v-else class="mysql-static-status">{{ content.ui.statusLabel }}: {{ content.ui.verified }}</span>
          <span
            v-if="mysqlLive(row.id) && fetchedLabel"
            class="mysql-fetched"
            title="Data fetched from bugs.mysql.com"
          >{{ fetchedLabel }}</span>
          <span v-if="mysqlLive(row.id)?.version" class="mysql-meta">
            {{ content.ui.versionLabel }}: {{ mysqlLive(row.id)?.version }}
          </span>
          <span v-if="mysqlLive(row.id)?.lastModified" class="mysql-meta">
            {{ content.ui.modifiedLabel }}: {{ mysqlLive(row.id)?.lastModified }}
          </span>
        </p>
        <a :href="row.url" target="_blank" rel="noopener noreferrer">bugs.mysql.com #{{ row.id }}</a>
      </article>
      </div>
    </div>
  </SectionShell>
</template>

<style scoped>
.mysql-block {
  margin-top: 1.75rem;
}

.research-featured {
  border: 2px solid var(--accent);
  padding: 1rem 1.2rem;
  background: linear-gradient(
    135deg,
    var(--surface),
    color-mix(in srgb, var(--accent) 8%, var(--surface))
  );
}

.mysql-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.mysql-grid .card {
  margin-bottom: 0;
}

@media (max-width: 760px) {
  .mysql-grid {
    grid-template-columns: 1fr;
  }
}

.mysql-block-title {
  font-size: 1.05rem;
  margin: 0 0 1rem;
  padding-bottom: 0.4rem;
  border-bottom: 2px solid var(--border);
}

.mysql-title {
  margin-bottom: 0.35rem;
  font-size: 1rem;
}

.mysql-card {
  padding: 0.85rem 1rem;
}

.mysql-card p {
  font-size: 0.92rem;
}

.research-description {
  font-size: 0.95rem;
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

.mysql-meta {
  color: var(--text-muted);
  font-size: 0.78rem;
}

.mysql-reporter-link {
  font-size: 0.8rem;
  font-weight: normal;
  color: var(--accent-dark);
  margin-inline-start: 0.75rem;
  text-decoration: none;
  border-bottom: 1px solid currentColor;
}

.research-description {
  margin: 0 0 0.5rem;
}

.research-repository {
  margin: 0;
}

.research-repository a {
  overflow-wrap: anywhere;
}
</style>
