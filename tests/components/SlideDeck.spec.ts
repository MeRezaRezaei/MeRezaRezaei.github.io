import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import SlideDeck from '../../src/components/SlideDeck.vue'
import { scrollToId } from '../../src/lib/scroll'

const slidesHtml = `
  <div class="slide"><div class="slide-scroll"><p>One</p></div></div>
  <div class="slide"><div class="slide-scroll"><p id="deep-target">Two</p></div></div>
  <div class="slide"><div class="slide-scroll"><p>Three</p></div></div>
`

describe('SlideDeck', () => {
  it('renders one dot per slide and starts on the first', () => {
    const wrapper = mount(SlideDeck, { slots: { default: slidesHtml }, attachTo: document.body })
    const dots = wrapper.findAll('button.deck-dot')
    expect(dots).toHaveLength(3)
    expect(dots[0].attributes('aria-current')).toBe('true')
    expect(wrapper.findAll('.slide')[0].attributes('aria-hidden')).toBe('false')
    expect(wrapper.findAll('.slide')[1].attributes('aria-hidden')).toBe('true')
    wrapper.unmount()
  })

  it('moves with the next arrow and dots', async () => {
    const wrapper = mount(SlideDeck, { slots: { default: slidesHtml }, attachTo: document.body })
    await wrapper.get('button.deck-next').trigger('click')
    expect(wrapper.findAll('button.deck-dot')[1].attributes('aria-current')).toBe('true')
    await wrapper.findAll('button.deck-dot')[2].trigger('click')
    expect(wrapper.findAll('button.deck-dot')[2].attributes('aria-current')).toBe('true')
    expect(wrapper.findAll('.slide')[2].attributes('aria-hidden')).toBe('false')
    wrapper.unmount()
  })

  it('disables prev on the first slide', () => {
    const wrapper = mount(SlideDeck, { slots: { default: slidesHtml }, attachTo: document.body })
    expect(wrapper.get('button.deck-prev').attributes('disabled')).toBeDefined()
    wrapper.unmount()
  })

  it('routes scrollToId targets to their slide', async () => {
    const wrapper = mount(SlideDeck, { slots: { default: slidesHtml }, attachTo: document.body })
    expect(scrollToId('deep-target')).toBe(true)
    await nextTick()
    expect(wrapper.findAll('button.deck-dot')[1].attributes('aria-current')).toBe('true')
    wrapper.unmount()
  })
})
