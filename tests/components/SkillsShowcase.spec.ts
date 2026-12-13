import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import SkillsSection from '../../src/components/SkillsSection.vue'

describe('SkillsSection showcase', () => {
  it('defaults to the Technical group so the scene fits the stage', () => {
    const wrapper = mount(SkillsSection)
    expect(wrapper.findAll('h3').map((h) => h.text())).toEqual(['Technical'])
    expect(wrapper.findAll('li')).toHaveLength(9)
    expect(wrapper.text()).toContain('full toolkit')
    expect(wrapper.text()).toContain('PHP (Laravel)')
  })

  it('filters to one group when its tab is clicked', async () => {
    const wrapper = mount(SkillsSection)
    const tab = wrapper.findAll('button.skill-tab').find((b) => b.text() === 'Technical')
    expect(tab).toBeDefined()
    await tab!.trigger('click')
    expect(wrapper.findAll('h3').map((h) => h.text())).toEqual(['Technical'])
    expect(wrapper.findAll('li')).toHaveLength(9)
    expect(wrapper.text()).toContain('PHP (Laravel)')
    expect(wrapper.text()).not.toContain('Nginx / HAProxy / Caddy')
    expect(tab!.attributes('aria-pressed')).toBe('true')
  })

  it('restores all groups via the All tab', async () => {
    const wrapper = mount(SkillsSection)
    const infraTab = wrapper.findAll('button.skill-tab').find((b) => b.text() === 'Infrastructure & DevOps')
    await infraTab!.trigger('click')
    expect(wrapper.findAll('li')).toHaveLength(9)
    const allTab = wrapper.findAll('button.skill-tab').find((b) => b.text() === 'All')
    await allTab!.trigger('click')
    expect(wrapper.findAll('li')).toHaveLength(27)
  })
})
