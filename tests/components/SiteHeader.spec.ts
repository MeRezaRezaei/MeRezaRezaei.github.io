import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SiteHeader from '../../src/components/SiteHeader.vue'
import { profile } from '../../src/data/resume'

describe('SiteHeader', () => {
  it('renders name, tagline and academic profile links', () => {
    const wrapper = mount(SiteHeader)
    expect(wrapper.find('h1').text()).toBe('Reza Rezaei')
    expect(wrapper.text()).toContain('Backend Developer | Economics Student | Problem Solver')

    const links = wrapper.findAll('a').map((a) => a.attributes('href'))
    expect(links).toContain('https://osf.io/nqse8')
    expect(links).toContain('https://orcid.org/0009-0001-7225-2608')
    wrapper.findAll('nav.academic-profiles a').forEach((a) => {
      expect(a.attributes('target')).toBe('_blank')
    })
  })

  it('renders a banner landmark with a labelled academic profiles nav', () => {
    const wrapper = mount(SiteHeader)
    expect(wrapper.find('header[role="banner"]').exists()).toBe(true)

    const nav = wrapper.find('nav[aria-label="Academic profiles"]')
    expect(nav.exists()).toBe(true)
    expect(nav.find('a[href="https://osf.io/nqse8"]').exists()).toBe(true)
    expect(nav.find('a[href="https://orcid.org/0009-0001-7225-2608"]').exists()).toBe(true)
  })

  it('states the situation and renders three evidence-backed path cards at open', () => {
    const wrapper = mount(SiteHeader)
    expect(wrapper.text()).toContain('Freelance backend developer since 2021')
    const cards = wrapper.findAll('article.path-card')
    expect(cards).toHaveLength(3)
    expect(wrapper.text()).toContain('Economics & Research')
    expect(wrapper.text()).toContain('DevOps & Infrastructure')
    // Each card carries a direct interaction (mailto) and proof links.
    expect(wrapper.findAll('a.path-mail')).toHaveLength(3)
    expect(wrapper.findAll('a.path-evidence-link').length).toBeGreaterThanOrEqual(3)
    expect(wrapper.findAll('a.proof-link')).toHaveLength(5)
    wrapper.findAll('a.proof-link').forEach((a) => {
      expect(a.attributes('target')).toBe('_blank')
    })
  })

  it('renders the now-focus line with the profile.nowFocus value', () => {
    const wrapper = mount(SiteHeader)
    const line = wrapper.find('p.now-focus')
    expect(line.exists()).toBe(true)
    expect(line.text()).toBe(
      'Now: operating pubg-sell.ir in production, publishing open-source via teleframe, researching incentive economics.',
    )
  })

  it('renders nothing in place of the now-focus line when nowFocus is absent', () => {
    const original = profile.nowFocus
    ;(profile as { nowFocus?: string }).nowFocus = undefined
    const wrapper = mount(SiteHeader)
    expect(wrapper.find('p.now-focus').exists()).toBe(false)
    expect(wrapper.find('h1').text()).toBe('Reza Rezaei')
    ;(profile as { nowFocus?: string }).nowFocus = original
  })
})