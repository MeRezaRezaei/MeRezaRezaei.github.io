import { describe, expect, it } from 'vitest'
import {
  academicProfiles,
  contact,
  education,
  experience,
  formatFetchedAt,
  languages,
  live,
  liveJson,
  profile,
  projects,
  research,
  skillGroups,
} from '../../src/data/resume'

describe('resume data', () => {
  it('has profile identity', () => {
    expect(profile.name).toBe('Reza Rezaei')
    expect(profile.tagline).toBe('Backend Developer | Economics Student | Problem Solver')
    expect(profile.summary.length).toBeGreaterThan(200)
    expect(profile.nowFocus).toBe(
      'Now: operating pubg-sell.ir in production, publishing open-source via teleframe, researching incentive economics.',
    )
  })

  it('has two complete skill groups', () => {
    expect(skillGroups).toHaveLength(3)
    expect(skillGroups[0].title).toBe('Technical')
    expect(skillGroups[0].skills).toHaveLength(9)
    expect(skillGroups[1].title).toBe('Economic & Analytical')
    expect(skillGroups[1].skills).toHaveLength(9)
  })

  it('has an Infrastructure & DevOps skill group with the nine production-stack items', () => {
    expect(skillGroups[2].title).toBe('Infrastructure & DevOps')
    expect(skillGroups[2].skills).toHaveLength(9)
    expect(skillGroups[2].skills.map((s) => s.name)).toContain('Nginx / HAProxy / Caddy')
    expect(skillGroups[2].skills.map((s) => s.name)).toContain('Redis + Kafka Event Pipelines')
    expect(skillGroups[2].skills.map((s) => s.name)).toContain('nftables + fail2ban Hardening')
  })

  it('has five projects with the four MySQL bug-report highlights', () => {
    expect(projects).toHaveLength(10)
    const mysql = projects[0]
    expect(mysql.title).toBe('MySQL Database Innovation')
    const highlights = mysql.highlights!
    expect(highlights).toHaveLength(4)
    expect(highlights.map((h) => h.url)).toEqual([
      'https://bugs.mysql.com/bug.php?id=117920',
      'https://bugs.mysql.com/bug.php?id=117899',
      'https://bugs.mysql.com/bug.php?id=117910',
      'https://bugs.mysql.com/bug.php?id=118027',
    ])
    expect(highlights.every((h) => h.verified)).toBe(true)
  })

  it('has four experience entries, freelance first', () => {
    expect(experience).toHaveLength(4)
    expect(experience[0].role).toBe('Freelance Backend Developer')
    expect(experience[0].period).toBe('September 2021 - Present')
  })

  it('has eight education entries including certification refs', () => {
    expect(education).toHaveLength(8)
    const certs = education.find((e) => e.title === 'Technical Certifications')
    expect(certs?.items).toHaveLength(6)
  })

  it('has languages and contact', () => {
    expect(languages).toEqual(['English (Professional)', 'Persian (Native)'])
    expect(contact.email).toBe('merezarezaei@gmail.com')
  })

  it('has two academic profiles with OSF and ORCID urls', () => {
    expect(academicProfiles).toHaveLength(2)
    expect(academicProfiles.map((a) => a.url)).toEqual([
      'https://osf.io/nqse8',
      'https://orcid.org/0009-0001-7225-2608',
    ])
  })

  it('has one research paper with the OSF DOI url', () => {
    expect(research).toHaveLength(1)
    expect(research[0].title).toBe('Redefining Incentive: A Theory of Competing Marginal Opportunities')
    expect(research[0].doiUrl).toBe('https://doi.org/10.17605/OSF.IO/NQSE8')
    expect(research[0].repository).toBe('Open Science Framework (OSF)')
  })

  it('includes the four verified projects appended to the existing list', () => {
    const titles = projects.map((p) => p.title)
    expect(titles).toContain('pubg-sell.ir — Production Laravel Marketplace')
    expect(projects.find((p) => p.title === 'pubg-sell.ir — Production Laravel Marketplace')?.summary).toContain(
      'Operated on a 3-node Ubuntu 24.04 cluster',
    )
    expect(titles).toContain('teleframe — Telegram Engine & Framework (open source)')
    expect(titles).toContain('open-tool-economics (open source, research)')
    expect(titles).toContain('lawsearch — Legal Semantic Search (private)')
  })

  it('includes the phrase proof-first language interpreter entry with its GitHub link', () => {
    const phrase = projects.find(
      (p) => p.title === 'phrase — Proof-First Language Interpreter (open source)',
    )
    expect(phrase).toBeDefined()
    expect(phrase!.links).toHaveLength(1)
    expect(phrase!.links![0].url).toBe('https://github.com/MeRezaRezaei/phrase')
    expect(phrase!.skills).toContain('Go')
  })

  it('exposes typed live helpers that stay safe when live data is absent', () => {
    expect(typeof live.githubFor).toBe('function')
    expect(typeof live.mysqlFor).toBe('function')
    expect(live.githubFor('definitely-not-a-repo-xyz')).toBeUndefined()
    expect(live.mysqlFor(999999)).toBeUndefined()
    expect(live.fetchedAtFormatted === null || typeof live.fetchedAtFormatted === 'string').toBe(true)
  })

  it('exposes the raw live.json payload with the contract shape', () => {
    expect(typeof liveJson.fetchedAt).toBe('string')
    expect(Array.isArray(liveJson.github)).toBe(true)
    expect(Array.isArray(liveJson.mysql)).toBe(true)
  })

  it('formats fetchedAt deterministically as YYYY-MM-DD when present', () => {
    if (live.fetchedAtFormatted !== null) {
      expect(live.fetchedAtFormatted).toBe(formatFetchedAt(liveJson.fetchedAt))
      expect(live.fetchedAtFormatted).toMatch(/^\d{4}-\d{2}-\d{2}$/)
    } else {
      expect(formatFetchedAt('')).toBeNull()
      expect(formatFetchedAt('not-a-date')).toBeNull()
    }
  })
})