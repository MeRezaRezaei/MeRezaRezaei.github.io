import { describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { SwiperSlide } from 'swiper/vue'
import SlideDeck from '../../src/components/SlideDeck.vue'
import { scrollToId } from '../../src/lib/scroll'

const slidesHtml = `
  <SwiperSlide class="slide"><div class="slide-scroll"><p>One</p></div></SwiperSlide>
  <SwiperSlide class="slide"><div class="slide-scroll"><p id="deep-target">Two</p></div></SwiperSlide>
  <SwiperSlide class="slide" data-slide-id="evidence"><div class="slide-scroll"><p>Three</p></div></SwiperSlide>
`

describe('SlideDeck', () => {
  it('renders one dot per slide and starts on the first', () => {
    const wrapper = mount(SlideDeck, { slots: { default: slidesHtml }, attachTo: document.body, props: { slideCount: 3 }, global: { components: { SwiperSlide } } })
    const dots = wrapper.findAll('button.deck-dot')
    expect(dots).toHaveLength(3)
    expect(dots[0].attributes('aria-current')).toBe('true')
    expect(wrapper.findAll('.slide')[0].attributes('aria-hidden')).toBe('false')
    expect(wrapper.findAll('.slide')[1].attributes('aria-hidden')).toBe('true')
    wrapper.unmount()
  })

  it('moves with the next arrow and dots', async () => {
    const wrapper = mount(SlideDeck, { slots: { default: slidesHtml }, attachTo: document.body, props: { slideCount: 3 }, global: { components: { SwiperSlide } } })
    await wrapper.get('button.deck-next').trigger('click')
    expect(wrapper.findAll('button.deck-dot')[1].attributes('aria-current')).toBe('true')
    await wrapper.findAll('button.deck-dot')[2].trigger('click')
    expect(wrapper.findAll('button.deck-dot')[2].attributes('aria-current')).toBe('true')
    expect(wrapper.findAll('.slide')[2].attributes('aria-hidden')).toBe('false')
    // Inactive slides are inert: not focusable, not in the a11y tree.
    expect(wrapper.findAll('.slide')[0].attributes('inert')).toBeDefined()
    expect(wrapper.findAll('.slide')[2].attributes('inert')).toBeUndefined()
    wrapper.unmount()
  })

  it('disables prev on the first slide', () => {
    const wrapper = mount(SlideDeck, { slots: { default: slidesHtml }, attachTo: document.body, props: { slideCount: 3 }, global: { components: { SwiperSlide } } })
    expect(wrapper.get('button.deck-prev').attributes('disabled')).toBeDefined()
    wrapper.unmount()
  })

  it('swipe up jumps to the proof slide and swipe down returns to start', async () => {
    const wrapper = mount(SlideDeck, { slots: { default: slidesHtml }, attachTo: document.body, props: { slideCount: 3 }, global: { components: { SwiperSlide } } })
    const deck = wrapper.get('.deck').element
    deck.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: 400, clientY: 600 }))
    deck.dispatchEvent(new MouseEvent('pointerup', { bubbles: true, clientX: 400, clientY: 350 }))
    await nextTick()
    expect(wrapper.findAll('button.deck-dot')[2].attributes('aria-current')).toBe('true')
    deck.dispatchEvent(new MouseEvent('pointerdown', { bubbles: true, clientX: 400, clientY: 350 }))
    deck.dispatchEvent(new MouseEvent('pointerup', { bubbles: true, clientX: 400, clientY: 600 }))
    await nextTick()
    expect(wrapper.findAll('button.deck-dot')[0].attributes('aria-current')).toBe('true')
    wrapper.unmount()
  })

  it('routes scrollToId targets to their slide', async () => {
    const wrapper = mount(SlideDeck, { slots: { default: slidesHtml }, attachTo: document.body, props: { slideCount: 3 }, global: { components: { SwiperSlide } } })
    expect(scrollToId('deep-target')).toBe(true)
    await nextTick()
    expect(wrapper.findAll('button.deck-dot')[1].attributes('aria-current')).toBe('true')
    wrapper.unmount()
  })
})
