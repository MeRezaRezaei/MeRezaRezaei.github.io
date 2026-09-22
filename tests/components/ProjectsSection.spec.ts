import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ProjectsSection from '../../src/components/ProjectsSection.vue'

describe('ProjectsSection', () => {
  const wrapper = mount(ProjectsSection)

  it('renders the projects section shell', () => {
    expect(wrapper.find('section#projects').exists()).toBe(true)
  })

  it('renders the original five project titles first, in order', () => {
    const titles = wrapper.findAll('h3.card-title').map((h) => h.text())
    expect(titles.slice(0, 5)).toEqual([
      'MySQL Database Innovation',
      'Forex Trading Bots',
      'EconoVerse Community',
      'MenuDigi',
      'Entrepreneurial Exploration',
    ])
  })

  it('renders all project cards including the five new entries', () => {
    const titles = wrapper.findAll('h3.card-title').map((h) => h.text())
    expect(titles).toHaveLength(10)
    for (const title of [
      'pubg-sell.ir — Production Laravel Marketplace',
      'teleframe — Telegram Engine & Framework (open source)',
      'open-tool-economics (open source, research)',
      'lawsearch — Legal Semantic Search (private)',
      'phrase — Proof-First Language Interpreter (open source)',
    ]) {
      expect(titles).toContain(title)
    }
  })

  it('renders the phrase card with its GitHub link', () => {
    const phraseCard = wrapper
      .findAll('article.card')
      .find((card) => card.find('h3.card-title').text() === 'phrase — Proof-First Language Interpreter (open source)')
    expect(phraseCard).toBeDefined()
    const link = phraseCard!.find('a[href="https://github.com/MeRezaRezaei/phrase"]')
    expect(link.exists()).toBe(true)
    expect(link.attributes('href')).toBe('https://github.com/MeRezaRezaei/phrase')
  })

  it('links to all four MySQL bug reports, EconoVerse and MenuDigi', () => {
    const hrefs = wrapper.findAll('a').map((a) => a.attributes('href'))
    const mysqlUrls = [
      'https://bugs.mysql.com/bug.php?id=117920',
      'https://bugs.mysql.com/bug.php?id=117899',
      'https://bugs.mysql.com/bug.php?id=117910',
      'https://bugs.mysql.com/bug.php?id=118027',
    ]
    for (const url of mysqlUrls) {
      expect(hrefs).toContain(url)
    }
    expect(hrefs).toContain('https://t.me/s/EconoVerseir')
    expect(hrefs).toContain('https://menudigi.ir/demo')
  })

  it('renders the links carried by the new project entries', () => {
    const hrefs = wrapper.findAll('a').map((a) => a.attributes('href'))
    expect(hrefs).toContain('https://pubg-sell.ir')
    expect(hrefs).toContain('https://github.com/MeRezaRezaei/teleframe')
    expect(hrefs).toContain('https://github.com/MeRezaRezaei/open-tool-economics')
    expect(hrefs).toContain('https://merezarezaei.github.io/open-tool-economics/')
  })

  it('shows a Private indicator for the empty-links entry without crashing', () => {
    const lawsearchCard = wrapper
      .findAll('article.card')
      .find((card) => card.find('h3.card-title').text() === 'lawsearch — Legal Semantic Search (private)')
    expect(lawsearchCard).toBeDefined()
    expect(lawsearchCard!.find('.project-private').text()).toBe('Private')
    expect(lawsearchCard!.findAll('a')).toHaveLength(0)
  })

  it('renders skill chips with the first being Database Architecture', () => {
    const chips = wrapper.findAll('li.chip')
    expect(chips.length).toBeGreaterThan(20)
    expect(chips[0].text()).toBe('Database Architecture')
  })

  it('renders the OBJECT table type highlight and its bug id', () => {
    expect(wrapper.text()).toContain('OBJECT Table Type for AI-Centric Symbolic Databases')
    expect(wrapper.html()).toContain('117920')
  })
})