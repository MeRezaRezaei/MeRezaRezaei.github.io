import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import CriteriaPaths from '../../src/components/CriteriaPaths.vue'
import SectionShell from '../../src/components/SectionShell.vue'
import { en, fa } from '../../src/i18n'
import { setCriterion, setPersona } from '../../src/lib/persona'

function resetState(): void {
  setCriterion(null)
  setPersona(null)
}

describe('CriteriaPaths', () => {
  afterEach(() => {
    resetState()
  })

  it('renders the two criteria with distinct palettes', () => {
    const wrapper = mount(CriteriaPaths)
    const labels = wrapper.findAll('button.criterion-card').map((b) => b.text())
    expect(labels).toHaveLength(2)
    expect(labels.some((t) => t.includes('Economy — Research & Analysis'))).toBe(true)
    expect(labels.some((t) => t.includes('IT — Build & Operate'))).toBe(true)
    expect(wrapper.find('.criteria-hint').exists()).toBe(true)
    wrapper.unmount()
  })

  it('selecting IT re-skins the page and mirrors database/problem-solving needs with MySQL proof', async () => {
    const wrapper = mount(CriteriaPaths)
    const itCard = wrapper
      .findAll('button.criterion-card')
      .find((b) => b.text().includes('IT — Build & Operate'))!
    await itCard.trigger('click')
    expect(document.documentElement.dataset.criteria).toBe('it')
    expect(localStorage.getItem('resume-criteria')).toBe('it')
    const panel = wrapper.get('.needs-panel')
    expect(panel.text()).toContain('cannot do what the product needs')
    expect(panel.text()).toContain('Why I can solve it')
    const hrefs = panel.findAll('a').map((a) => a.attributes('href'))
    expect(hrefs).toContain('https://bugs.mysql.com/search.php?cmd=display&status=All&severity=all&reporter=18381328')
    expect(hrefs).toContain('https://pubg-sell.ir')
    wrapper.unmount()
  })

  it('focusing a need lights its path and persists it', async () => {
    const wrapper = mount(CriteriaPaths)
    await wrapper
      .findAll('button.criterion-card')
      .find((b) => b.text().includes('IT — Build & Operate'))!
      .trigger('click')
    const focus = wrapper.findAll('button.need-focus')[0]
    await focus.trigger('click')
    expect(focus.attributes('aria-pressed')).toBe('true')
    expect(localStorage.getItem('resume-persona')).toBe('development')
    wrapper.unmount()
  })

  it('selecting Economy applies the amber palette and mirrors research needs with DOI proof', async () => {
    const wrapper = mount(CriteriaPaths)
    await wrapper
      .findAll('button.criterion-card')
      .find((b) => b.text().includes('Economy — Research & Analysis'))!
      .trigger('click')
    expect(document.documentElement.dataset.criteria).toBe('economy')
    const panel = wrapper.get('.needs-panel')
    expect(panel.text()).toContain('theory of incentives')
    const hrefs = panel.findAll('a').map((a) => a.attributes('href'))
    expect(hrefs).toContain('https://doi.org/10.17605/OSF.IO/NQSE8')
    wrapper.unmount()
  })

  it('resets criterion and path together', async () => {
    const wrapper = mount(CriteriaPaths)
    await wrapper
      .findAll('button.criterion-card')
      .find((b) => b.text().includes('Economy — Research & Analysis'))!
      .trigger('click')
    expect(wrapper.find('.needs-panel').exists()).toBe(true)
    await wrapper.get('button.persona-reset').trigger('click')
    expect(wrapper.find('.needs-panel').exists()).toBe(false)
    expect(document.documentElement.dataset.criteria).toBe('')
    expect(localStorage.getItem('resume-criteria')).toBeNull()
    expect(localStorage.getItem('resume-persona')).toBeNull()
    wrapper.unmount()
  })

  it('keeps en/fa criteria structures in parity', () => {
    expect(fa.criteria.map((c) => c.id)).toEqual(en.criteria.map((c) => c.id))
    fa.criteria.forEach((criterion, index) => {
      expect(criterion.needs).toHaveLength(en.criteria[index].needs.length)
      criterion.needs.forEach((need, needIndex) => {
        expect(need.proof).toHaveLength(en.criteria[index].needs[needIndex].proof.length)
        expect(need.persona).toBe(en.criteria[index].needs[needIndex].persona)
      })
    })
  })
})

describe('SectionShell persona highlighting', () => {
  afterEach(() => {
    resetState()
  })

  it('dims sections outside the active path and matches those inside', () => {
    setPersona('economics')
    const research = mount(SectionShell, {
      props: { id: 'research', title: 'Research and Publications' },
      slots: { default: '<p>x</p>' },
    })
    expect(research.get('section#research').classes()).toContain('section--matched')
    const education = mount(SectionShell, {
      props: { id: 'education', title: 'Education & Certifications' },
      slots: { default: '<p>x</p>' },
    })
    expect(education.get('section#education').classes()).toContain('section--dimmed')
  })
})
