import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SkillsSection from '../../src/components/SkillsSection.vue'

describe('SkillsSection', () => {
  it('renders both groups and all skills', () => {
    const wrapper = mount(SkillsSection)
    expect(wrapper.find('section#skills').exists()).toBe(true)
    const headings = wrapper.findAll('h3')
    expect(headings.map((h) => h.text())).toEqual(['Technical', 'Economic & Analytical', 'Infrastructure & DevOps'])
    const items = wrapper.findAll('li')
    expect(items).toHaveLength(27)
    expect(wrapper.text()).toContain('PHP (Laravel)')
    expect(wrapper.text()).toContain('MadelineProto')
    expect(wrapper.text()).toContain('Cross-Disciplinary Analysis')
  })

  it('renders the Infrastructure & DevOps group', () => {
    const wrapper = mount(SkillsSection)
    expect(wrapper.text()).toContain('Infrastructure & DevOps')
    expect(wrapper.text()).toContain('Nginx / HAProxy / Caddy')
    expect(wrapper.text()).toContain('Redis + Kafka Event Pipelines')
    expect(wrapper.text()).toContain('Vault Secrets Management')
  })

  it('renders the cross-disciplinary entry with bold name and detail', () => {
    const wrapper = mount(SkillsSection)
    const entry = wrapper.findAll('li').find((li) => li.text().includes('Cross-Disciplinary'))
    expect(entry?.find('strong').text()).toBe('Cross-Disciplinary Analysis')
    expect(entry?.text()).toContain('economic framework')
  })
})