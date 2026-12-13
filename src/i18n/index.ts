import { computed, ref, type ComputedRef, type Ref } from 'vue'
import { en } from './en'
import { fa } from './fa'
import type { Locale, ResumeContent } from './types'

export type { Locale, ResumeContent } from './types'
export { en, fa }

const STORAGE_KEY = 'resume-locale'
const messages: Record<Locale, ResumeContent> = { en, fa }

function detectInitialLocale(): Locale {
  try {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
    if (saved === 'fa' || saved === 'en') return saved
  } catch {
    // storage unavailable (privacy mode / SSR) — fall through to English
  }
  return 'en'
}

const locale: Ref<Locale> = ref(detectInitialLocale())

function applyLocale(next: Locale): void {
  try {
    localStorage.setItem(STORAGE_KEY, next)
  } catch {
    // ignore write failures; the in-memory locale still switches
  }
  if (typeof document !== 'undefined') {
    document.documentElement.lang = next
    document.documentElement.dir = next === 'fa' ? 'rtl' : 'ltr'
    document.title = messages[next].ui.pageTitle
  }
}

export function setLocale(next: Locale): void {
  locale.value = next
  applyLocale(next)
}

export function toggleLocale(): void {
  setLocale(locale.value === 'en' ? 'fa' : 'en')
}

applyLocale(locale.value)

export function useLocale(): {
  locale: Ref<Locale>
  isFa: ComputedRef<boolean>
  setLocale: typeof setLocale
  toggleLocale: typeof toggleLocale
} {
  return {
    locale,
    isFa: computed(() => locale.value === 'fa'),
    setLocale,
    toggleLocale,
  }
}

export function useResumeContent(): ComputedRef<ResumeContent> {
  return computed(() => messages[locale.value])
}
