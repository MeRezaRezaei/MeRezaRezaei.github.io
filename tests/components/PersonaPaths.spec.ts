import { afterEach, describe, expect, it } from 'vitest'
import { mount } from '@vue/test-utils'
import PersonaPaths from '../../src/components/PersonaPaths.vue'
import SectionShell from '../../src/components/SectionShell.vue'
import { en, fa } from '../../src/i18n'
import { setPersona } from '../../src/lib/persona'

describe('PersonaPaths', () => {
  afterEach(() => {
    setPersona(null)
  })

  it('renders the three audience paths', () => {
    const wrapper = mount(PersonaPaths)
    const labels = wrapper.findAll('button.persona-card').map((b) => b.text())
    expect(labels.some((t) => t.includes('Economics & Research'))).toBe(true)
    expect(labels.some((t) => t.includes('Development'))).toBe(true)
    expect(labels.some((t) => t.includes('DevOps & Infrastructure'))).toBe(true)
    expect(wrapper.text()).toContain('Start with your goal')
  })

  it('shows what Reza can do for the chosen audience and persists the choice', async () => {
    const wrapper = mount(PersonaPaths)
    const economics = wrapper
      .findAll('button.persona-card')
      .find((b) => b.text().includes('Economics & Research'))!
    await economics.trigger('click')
    expect(economics.attributes('aria-pressed')).toBe('true')
    const panel = wrapper.get('.persona-panel')
    expect(panel.text()).toContain('What I can do for you')
    expect(panel.text()).toContain('Published preprint')
    expect(panel.text()).toContain('Why believe me — the evidence')
    expect(panel.text()).toContain('Read the research')
    const mailto = panel.get('a.persona-cta')
    expect(mailto.attributes('href')).toContain('mailto:merezarezaei@gmail.com')
    expect(mailto.attributes('href')).toContain('Economics%20research%20collaboration')
    expect(localStorage.getItem('resume-persona')).toBe('economics')
    wrapper.unmount()
  })

  it('clears the path and panel via Show everything', async () => {
    const wrapper = mount(PersonaPaths)
    const devops = wrapper
      .findAll('button.persona-card')
      .find((b) => b.text().includes('DevOps & Infrastructure'))!
    await devops.trigger('click')
    expect(wrapper.find('.persona-panel').exists()).toBe(true)
    expect(wrapper.text()).toContain('baremetal cluster behind HAProxy')
    await wrapper.get('button.persona-reset').trigger('click')
    expect(wrapper.find('.persona-panel').exists()).toBe(false)
    expect(localStorage.getItem('resume-persona')).toBeNull()
    wrapper.unmount()
  })

  it('keeps en/fa persona structures in parity', () => {
    expect(fa.personas.map((p) => p.id)).toEqual(en.personas.map((p) => p.id))
    fa.personas.forEach((persona, index) => {
      expect(persona.evidence).toHaveLength(en.personas[index].evidence.length)
      expect(persona.ctaTarget).toBe(en.personas[index].ctaTarget)
      expect(persona.mailSubject.length).toBeGreaterThan(0)
    })
    expect(fa.evidenceItems).toHaveLength(en.evidenceItems.length)
    expect(fa.situationFacts).toHaveLength(en.situationFacts.length)
  })
})

describe('SectionShell persona highlighting', () => {
  afterEach(() => {
    setPersona(null)
  })

  it('dims sections outside the active path and matches those inside', () => {
    setPersona('economics')
    const research = mount(SectionShell, {
      props: { id: 'research', title: 'Research and Publications' },
      slots: { default: '<p>x</p>' },
    })
    expect(research.get('section#research').classes()).toContain('section--matched')
    expect(research.get('section#research').classes()).not.toContain('section--dimmed')

    const education = mount(SectionShell, {
      props: { id: 'education', title: 'Education & Certifications' },
      slots: { default: '<p>x</p>' },
    })
    expect(education.get('section#education').classes()).toContain('section--dimmed')
  })

  it('applies no dimming when no path is selected', () => {
    setPersona(null)
    const wrapper = mount(SectionShell, {
      props: { id: 'education', title: 'Education & Certifications' },
      slots: { default: '<p>x</p>' },
    })
    const classes = wrapper.get('section#education').classes()
    expect(classes).not.toContain('section--dimmed')
    expect(classes).not.toContain('section--matched')
  })
})
