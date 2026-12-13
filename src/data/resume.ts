import rawLive from './live.json'
import { en } from '../i18n/en'
import type { Locale } from '../i18n/types'

export type {
  AcademicProfile,
  Education,
  Experience,
  LinkEntry,
  Locale,
  Profile,
  Project,
  ProjectHighlight,
  ResearchPaper,
  ResumeContent,
  Skill,
  SkillGroup,
  UiStrings,
} from '../i18n/types'

// Legacy English exports — `en` is also the default locale, so these stay
// the source of truth for existing consumers/tests. Localized rendering
// goes through `useResumeContent()` in `src/i18n`.
export const profile = en.profile
export const skillGroups = en.skillGroups
export const projects = en.projects
export const experience = en.experience
export const education = en.education
export const languages = en.languages
export const research = en.research
export const academicProfiles = en.academicProfiles

export const contact: { email: string } = {
  email: en.contactEmail,
}

export interface LiveGithubEntry {
  name: string
  description: string | null
  language: string | null
  stars: number
  updatedAt: string | null
  htmlUrl: string
}

export interface LiveMysqlEntry {
  id: number
  title: string | null
  status: string | null
  lastModified: string | null
  version?: string | null
  reporterId?: number
  reporterUrl?: string
}

export interface LiveData {
  fetchedAt: string
  github: LiveGithubEntry[]
  mysql: LiveMysqlEntry[]
}

export function formatDate(iso: string | null | undefined): string | null {
  if (!iso) return null
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return null
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export const formatFetchedAt = formatDate

/**
 * Locale-aware date for UI labels. English keeps the canonical
 * `YYYY-MM-DD` shape; Persian renders via `Intl` (Jalali calendar,
 * Latin digits) so ranges like `1405-06-30` stay unambiguous.
 */
export function formatDateLocalized(
  iso: string | null | undefined,
  locale: Locale,
): string | null {
  if (!iso) return null
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return null
  if (locale === 'en') return formatDate(iso)
  try {
    return new Intl.DateTimeFormat('fa-IR-u-nu-latn', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date)
  } catch {
    return formatDate(iso)
  }
}

const parsedLive = rawLive as LiveData

export const live = {
  githubFor(name: string): LiveGithubEntry | undefined {
    return parsedLive.github?.find((entry) => entry.name === name)
  },
  mysqlFor(id: number): LiveMysqlEntry | undefined {
    return parsedLive.mysql?.find((entry) => entry.id === id)
  },
  get fetchedAtFormatted(): string | null {
    return formatFetchedAt(parsedLive.fetchedAt)
  },
}

export function liveReposForStrip(count = 6): LiveGithubEntry[] {
  return parsedLive.github?.slice(0, count) ?? []
}

export const liveJson: LiveData = parsedLive

export function mysqlReporterUrl(): string | null {
  if (!parsedLive.mysql?.length) return null
  const entry = parsedLive.mysql.find((item) => item.reporterUrl)
  return entry?.reporterUrl ?? 'https://bugs.mysql.com/search.php?cmd=display&status=All&severity=all&reporter=18381328'
}
