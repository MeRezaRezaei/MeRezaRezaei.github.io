import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ProjectsSection from '../../src/components/ProjectsSection.vue'

describe('ProjectsSection', () => {
  const wrapper = mount(ProjectsSection)

  it('renders the projects section shell', () => {
    expect(wrapper.find('section#projects').exists()).toBe(true)
  })

  it('renders all project titles in order', () => {
    const titles = wrapper.findAll('h3.card-title').map((h) => h.text())
    expect(titles).toEqual([
      'MySQL Database Innovation',
      'Forex Trading Bots',
      'EconoVerse Community',
      'MenuDigi',
      'Entrepreneurial Exploration',
    ])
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