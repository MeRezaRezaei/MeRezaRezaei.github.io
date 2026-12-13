import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import EvidenceSection from '../../src/components/EvidenceSection.vue'
import { setPersona } from '../../src/lib/persona'

describe('EvidenceSection', () => {
  afterEach(() => {
    setPersona(null)
  })

  it('renders proof cards with verify links to primary sources', () => {
    const wrapper = mount(EvidenceSection)
    expect(wrapper.find('section#evidence').exists()).toBe(true)
    expect(wrapper.find('h2.section-title').text()).toBe('Proof, not promises')
    const cards = wrapper.findAll('article.evidence-card')
    expect(cards).toHaveLength(8)
    const hrefs = wrapper.findAll('a.evidence-verify').map((a) => a.attributes('href'))
    expect(hrefs).toContain('https://pubg-sell.ir')
    expect(hrefs).toContain('https://doi.org/10.17605/OSF.IO/NQSE8')
    expect(hrefs).toContain('https://orcid.org/0009-0001-7225-2608')
    expect(hrefs).toContain('https://github.com/MeRezaRezaei/teleframe')
    // The certification card carries no external link by design.
    expect(hrefs).toHaveLength(7)
    wrapper.findAll('a.evidence-verify').forEach((a) => {
      expect(a.attributes('target')).toBe('_blank')
    })
  })

  it('dims evidence that does not prove the active path', () => {
    setPersona('economics')
    const wrapper = mount(EvidenceSection)
    const osf = wrapper.findAll('article.evidence-card').find((c) => c.text().includes('OSF preprint'))!
    const teleframe = wrapper
      .findAll('article.evidence-card')
      .find((c) => c.text().includes('teleframe'))!
    expect(osf.classes()).not.toContain('evidence-card--dimmed')
    expect(teleframe.classes()).toContain('evidence-card--dimmed')
    wrapper.unmount()
  })
})
