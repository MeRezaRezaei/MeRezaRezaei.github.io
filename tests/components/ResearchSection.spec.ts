import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import ResearchSection from '../../src/components/ResearchSection.vue'
import type { LiveMysqlEntry } from '../../src/data/resume'

const mysqlLive = vi.hoisted(() => new Map<number, LiveMysqlEntry>())
const fetchedAtValue = vi.hoisted(() => ({ value: null as string | null }))
const reporterUrlValue = vi.hoisted(() => ({ value: null as string | null }))

vi.mock('../../src/data/resume', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../../src/data/resume')>()
  return {
    ...actual,
    live: {
      githubFor: actual.live.githubFor,
      mysqlFor: (id: number) => mysqlLive.get(id) ?? undefined,
      get fetchedAtFormatted() {
        return fetchedAtValue.value
      },
    },
    mysqlReporterUrl: () => reporterUrlValue.value,
  }
})

describe('ResearchSection', () => {
  const wrapper = mount(ResearchSection)

  it('renders the research section shell with its heading', () => {
    expect(wrapper.find('section#research').exists()).toBe(true)
    expect(wrapper.find('h2').text()).toBe('Research and Publications')
  })

  it('renders the paper details', () => {
    expect(wrapper.find('h3').text()).toBe(
      'Redefining Incentive: A Theory of Competing Marginal Opportunities',
    )
    expect(wrapper.text()).toContain('2025 | Preprint')
    expect(wrapper.text()).toContain('Open Science Framework (OSF)')
  })

  it('links to the DOI in a new tab', () => {
    const doiLink = wrapper.find('a[href="https://doi.org/10.17605/OSF.IO/NQSE8"]')
    expect(doiLink.exists()).toBe(true)
    expect(doiLink.attributes('target')).toBe('_blank')
  })

  it('lists the four MySQL bug reports with static Verified status by default', () => {
    const rows = wrapper.findAll('.mysql-card')
    expect(rows).toHaveLength(4)
    for (const card of rows) {
      expect(card.find('.mysql-static-status').text()).toBe('Status: Verified')
      expect(card.find('.mysql-live-status').exists()).toBe(false)
    }
  })

  it('renders the live status and fetched marker when a mysql entry exists', () => {
    mysqlLive.set(117920, {
      id: 117920,
      title: 'Integrated Data Management',
      status: 'Verified',
      lastModified: '9 Apr 2025 13:03',
    })
    fetchedAtValue.value = '2026-09-21'
    const wrapper = mount(ResearchSection)
    const card = wrapper.find('[data-bug-id="117920"]')
    expect(card.exists()).toBe(true)
    expect(card.find('.mysql-live-status').text()).toBe('Status: Verified — live')
    expect(card.find('.mysql-fetched').text()).toBe('fetched 2026-09-21')
    expect(card.find('.mysql-static-status').exists()).toBe(false)
  })

  it('keeps the static Verified status as fallback when no live entry exists', () => {
    mysqlLive.clear()
    fetchedAtValue.value = null
    const wrapper = mount(ResearchSection)
    const card = wrapper.find('[data-bug-id="117920"]')
    expect(card.exists()).toBe(true)
    expect(card.find('.mysql-static-status').text()).toBe('Status: Verified')
    expect(card.find('.mysql-live-status').exists()).toBe(false)
  })

  it('renders version and lastModified when present on a live entry', () => {
    mysqlLive.set(117920, {
      id: 117920,
      title: 'Integrated Data Management',
      status: 'Verified',
      lastModified: '9 Apr 2025 13:03',
      version: '8.4',
    })
    const wrapper = mount(ResearchSection)
    const card = wrapper.find('[data-bug-id="117920"]')
    const metas = card.findAll('.mysql-meta')
    expect(metas[0]!.text()).toBe('Version: 8.4')
    expect(metas[1]!.text()).toBe('Modified: 9 Apr 2025 13:03')
  })

  it('renders nothing for absent version and lastModified fields', () => {
    mysqlLive.set(117920, {
      id: 117920,
      title: 'Integrated Data Management',
      status: 'Verified',
      lastModified: null,
      version: null,
    })
    const wrapper = mount(ResearchSection)
    const card = wrapper.find('[data-bug-id="117920"]')
    expect(card.find('.mysql-meta').exists()).toBe(false)
  })

  it('renders the reporter link with the exact href when live mysql data exists', () => {
    reporterUrlValue.value = 'https://bugs.mysql.com/search.php?cmd=display&status=All&severity=all&reporter=18381328'
    const wrapper = mount(ResearchSection)
    const link = wrapper.find('a.mysql-reporter-link')
    expect(link.exists()).toBe(true)
    expect(link.attributes('href')).toBe('https://bugs.mysql.com/search.php?cmd=display&status=All&severity=all&reporter=18381328')
    expect(link.attributes('target')).toBe('_blank')
    expect(link.attributes('rel')).toBe('noopener noreferrer')
    expect(link.text()).toBe('All reports by Reza Rezaei →')
  })

  it('omits the reporter link when there is no live mysql data', () => {
    reporterUrlValue.value = null
    const wrapper = mount(ResearchSection)
    expect(wrapper.find('a.mysql-reporter-link').exists()).toBe(false)
  })
})