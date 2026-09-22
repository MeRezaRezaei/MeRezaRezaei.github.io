import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import ResearchSection from '../../src/components/ResearchSection.vue'

describe('ResearchSection', () => {
  const wrapper = mount(ResearchSection)

  it('renders the research section shell with its heading', () => {
    expect(wrapper.find('section#research').exists()).toBe(true)
    expect(wrapper.find('h2').text()).toBe('Research and Publications')
  })

  it('renders the paper details', () => {
    expect(wrapper.find('h3').text()).toBe(
      'Redefining Incentive: A Theory of Subjective Risk and Marginal Opportunities',
    )
    expect(wrapper.text()).toContain('2025 | Preprint')
    expect(wrapper.text()).toContain('Open Science Framework (OSF)')
  })

  it('links to the DOI in a new tab', () => {
    const doiLink = wrapper.find('a[href="https://doi.org/10.17605/OSF.IO/NQSE8"]')
    expect(doiLink.exists()).toBe(true)
    expect(doiLink.attributes('target')).toBe('_blank')
  })
})