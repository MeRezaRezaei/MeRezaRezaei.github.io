import { describe, expect, it, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import App from '../src/App.vue'
import liveJson from '../src/data/live.json'

const liveState = vi.hoisted(() => ({ hasLive: false }))

vi.mock('../src/data/resume', async (importOriginal) => {
  const actual = await importOriginal<typeof import('../src/data/resume')>()
  return {
    ...actual,
    live: {
      githubFor: actual.live.githubFor,
      mysqlFor: actual.live.mysqlFor,
      get fetchedAtFormatted() {
        return liveState.hasLive ? '2026-09-21' : null
      },
    },
  }
})

describe('App', () => {
  it('renders the hero header', () => {
    const wrapper = mount(App)
    const header = wrapper.get('header.site-header')
    expect(header.find('h1').text()).toBe('Reza Rezaei')
    expect(header.text()).toContain('Backend Developer | Economics Graduate | Problem Solver')
  })

  it('renders academic profile links in the header', () => {
    const wrapper = mount(App)
    const header = wrapper.get('header.site-header')
    const hrefs = header.findAll('a').map((a) => a.attributes('href'))
    expect(hrefs).toContain('https://osf.io/nqse8')
    expect(hrefs).toContain('https://orcid.org/0009-0001-7225-2608')
  })

  it('renders sections in the expected order', () => {
    const wrapper = mount(App)
    const sections = wrapper.findAll('section.section')
    expect(sections.map((s) => s.attributes('id'))).toEqual([
      'about',
      'skills',
      'projects',
      'github-activity',
      'evidence',
      'research',
      'experience',
      'education',
      'languages',
    ])
    expect(
      sections.map((s) => s.find('h2.section-title').text()),
    ).toEqual([
      'About Me',
      'Skills',
      'Projects & Initiatives',
      'GitHub Activity',
      'Proof, not promises',
      'Research and Publications',
      'Professional Experience',
      'Education & Certifications',
      'Languages',
    ])
  })

  it('renders the key projects', () => {
    const wrapper = mount(App)
    const text = wrapper.text()
    expect(text).toContain('MySQL Database Innovation')
    expect(text).toContain('OBJECT Table Type for AI-Centric Symbolic Databases')
    expect(text).toContain('Redefining Incentive: A Theory of Competing Marginal Opportunities')
  })

  it('renders the footer with the contact email', () => {
    const wrapper = mount(App)
    const footer = wrapper.get('footer.site-footer')
    expect(footer.text()).toContain('merezarezaei@gmail.com')
  })

  it('renders a skip link as the first element, pointing at main content', () => {
    const wrapper = mount(App)
    const skipLink = wrapper.find('a.skip-link')
    expect(skipLink.exists()).toBe(true)
    expect(skipLink.attributes('href')).toBe('#main-content')
    expect(wrapper.findAll('a')[0].attributes('href')).toBe('#main-content')
  })

  it('wraps the sections in a main element with the skip-link target', () => {
    const wrapper = mount(App)
    const main = wrapper.get('main#main-content')
    expect(main.find('section#about').exists()).toBe(true)
  })

  it('uses landmark roles for header and footer', () => {
    const wrapper = mount(App)
    expect(wrapper.find('header[role="banner"]').exists()).toBe(true)
    expect(wrapper.find('footer[role="contentinfo"]').exists()).toBe(true)
  })

  it('renders the GitHub Activity section when live data is present', () => {
    const wrapper = mount(App)
    const section = wrapper.get('section#github-activity')
    expect(section.find('h2.section-title').text()).toBe('GitHub Activity')
    const freshest = liveJson.github[0]
    const repoLink = section.findAll('a').find((a) => a.text() === freshest.name)
    expect(repoLink?.attributes('href')).toBe(freshest.htmlUrl)
    expect(section.find('.gh-chip-language').text()).toBe(freshest.language)
    expect(section.text()).toContain('More on GitHub')
  })

  it('shows the freshness line when live data is present', () => {
    liveState.hasLive = true
    const wrapper = mount(App)
    const line = wrapper.find('.freshness-line')
    expect(line.exists()).toBe(true)
    expect(line.text()).toBe('Data refreshed from live sources: 2026-09-21')
  })

  it('hides the freshness line when live data is absent', () => {
    liveState.hasLive = false
    const wrapper = mount(App)
    expect(wrapper.find('.freshness-line').exists()).toBe(false)
  })
})