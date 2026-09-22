import { describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import EntryCard from '../../src/components/EntryCard.vue'

describe('EntryCard', () => {
  it('renders title, meta, description and bullets', () => {
    const wrapper = mount(EntryCard, {
      props: {
        title: 'Job Title',
        meta: 'Acme | 2020 - 2021',
        description: 'What I did there.',
        bullets: ['One', 'Two'],
      },
    })
    expect(wrapper.find('h3.card-title').text()).toBe('Job Title')
    expect(wrapper.find('p.meta').text()).toBe('Acme | 2020 - 2021')
    expect(wrapper.text()).toContain('What I did there.')
    expect(wrapper.findAll('li').map((li) => li.text())).toEqual(['One', 'Two'])
  })

  it('omits meta, description and bullets when not provided', () => {
    const wrapper = mount(EntryCard, { props: { title: 'Solo' } })
    expect(wrapper.find('p.meta').exists()).toBe(false)
    expect(wrapper.findAll('li')).toHaveLength(0)
  })
})