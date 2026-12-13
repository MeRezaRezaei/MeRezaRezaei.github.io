import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SiteHeader from '../../src/components/SiteHeader.vue'
import SiteNav from '../../src/components/SiteNav.vue'
import {
  en,
  fa,
  setLocale,
  toggleLocale,
  useLocale,
  useResumeContent,
} from '../../src/i18n'
import { formatDate, formatDateLocalized } from '../../src/data/resume'

describe('locale', () => {
  afterEach(() => {
    setLocale('en')
  })

  it('defaults to English with ltr direction', () => {
    setLocale('en')
    const { locale, isFa } = useLocale()
    expect(locale.value).toBe('en')
    expect(isFa.value).toBe(false)
    expect(useResumeContent().value.profile.name).toBe('Reza Rezaei')
    expect(document.documentElement.lang).toBe('en')
    expect(document.documentElement.dir).toBe('ltr')
  })

  it('switches content, document lang/dir, title and persisted choice to Persian', () => {
    setLocale('fa')
    const { locale, isFa } = useLocale()
    expect(locale.value).toBe('fa')
    expect(isFa.value).toBe(true)
    expect(useResumeContent().value.profile.name).toBe('رضا رضایی')
    expect(useResumeContent().value.ui.about).toBe('دربارهٔ من')
    expect(useResumeContent().value.ui.projects).toBe('پروژه‌ها و ابتکارها')
    expect(document.documentElement.lang).toBe('fa')
    expect(document.documentElement.dir).toBe('rtl')
    expect(document.title).toContain('رضا رضایی')
    expect(localStorage.getItem('resume-locale')).toBe('fa')
  })

  it('toggles en -> fa -> en', () => {
    setLocale('en')
    toggleLocale()
    expect(useLocale().locale.value).toBe('fa')
    toggleLocale()
    expect(useLocale().locale.value).toBe('en')
    expect(useResumeContent().value.profile.name).toBe('Reza Rezaei')
  })

  it('keeps the en/fa content structurally in parity', () => {
    expect(fa.projects).toHaveLength(en.projects.length)
    expect(fa.skillGroups).toHaveLength(en.skillGroups.length)
    expect(fa.experience).toHaveLength(en.experience.length)
    expect(fa.education).toHaveLength(en.education.length)
    expect(fa.research).toHaveLength(en.research.length)
    expect(fa.academicProfiles).toHaveLength(en.academicProfiles.length)
    expect(fa.profile.roles).toHaveLength(en.profile.roles.length)
    fa.skillGroups.forEach((group, i) => {
      expect(group.skills).toHaveLength(en.skillGroups[i].skills.length)
    })
    fa.projects.forEach((project, i) => {
      expect(project.highlights?.length ?? 0).toBe(en.projects[i].highlights?.length ?? 0)
      expect(project.links?.length ?? 0).toBe(en.projects[i].links?.length ?? 0)
      expect(project.skills).toHaveLength(en.projects[i].skills.length)
    })
    // Language-neutral anchors must survive translation untouched.
    expect(fa.projects[0].highlights?.map((h) => h.url)).toEqual(
      en.projects[0].highlights?.map((h) => h.url),
    )
    expect(fa.research[0].doiUrl).toBe(en.research[0].doiUrl)
    expect(fa.academicProfiles.map((p) => p.url)).toEqual(en.academicProfiles.map((p) => p.url))
    expect(fa.contactEmail).toBe(en.contactEmail)
  })

  it('renders the header in Persian when fa is active', () => {
    setLocale('fa')
    const wrapper = mount(SiteHeader)
    expect(wrapper.find('h1').text()).toBe('رضا رضایی')
    expect(wrapper.text()).toContain('توسعه‌دهندهٔ بک‌اند | فارغ‌التحصیل اقتصاد | حل‌کنندهٔ مسئله')
    wrapper.unmount()
  })

  it('renders the header in English when en is active', () => {
    setLocale('en')
    const wrapper = mount(SiteHeader)
    expect(wrapper.find('h1').text()).toBe('Reza Rezaei')
    expect(wrapper.text()).toContain('Backend Developer | Economics Graduate | Problem Solver')
    wrapper.unmount()
  })

  it('toggles language from the sticky nav switcher', async () => {
    setLocale('en')
    const wrapper = mount(SiteNav)
    const toggle = wrapper.get('button.locale-toggle')
    expect(toggle.text()).toBe('فارسی')
    await toggle.trigger('click')
    expect(useLocale().locale.value).toBe('fa')
    expect(wrapper.get('button.locale-toggle').text()).toBe('English')
    expect(wrapper.get('button.locale-toggle').attributes('aria-pressed')).toBe('true')
    expect(document.documentElement.dir).toBe('rtl')
    wrapper.unmount()
  })
})

describe('formatDateLocalized', () => {
  const iso = '2026-09-21T12:00:00'

  it('keeps the canonical YYYY-MM-DD shape for English', () => {
    expect(formatDateLocalized(iso, 'en')).toBe(formatDate(iso))
    expect(formatDateLocalized(iso, 'en')).toMatch(/^\d{4}-\d{2}-\d{2}$/)
  })

  it('renders a Jalali date with Latin digits for Persian', () => {
    const formatted = formatDateLocalized(iso, 'fa')
    expect(formatted).toMatch(/^\d{4}\/\d{2}\/\d{2}$/)
    expect(formatted).not.toBe(formatDateLocalized(iso, 'en'))
  })

  it('returns null for absent or invalid input in both locales', () => {
    expect(formatDateLocalized(null, 'en')).toBeNull()
    expect(formatDateLocalized(undefined, 'fa')).toBeNull()
    expect(formatDateLocalized('', 'fa')).toBeNull()
    expect(formatDateLocalized('not-a-date', 'en')).toBeNull()
    expect(formatDateLocalized('not-a-date', 'fa')).toBeNull()
  })
})
