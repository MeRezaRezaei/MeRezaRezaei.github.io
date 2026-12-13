// ─────────────────────────────────────────────────────────────────────────────
// DTO STRUCTURE — the contract of what data each screen shows, to whom.
//
// This module is deliberately language-free: it defines the *kinds* of data
// (profile, criteria, needs, evidence, sections…) and the order in which the
// resume deck presents them. Language DTOs (`src/i18n/en.ts`, `src/i18n/fa.ts`)
// only supply localized values that conform to these shapes — swapping or
// adding a language never touches structure, and restructuring a screen
// never touches translations.
// ─────────────────────────────────────────────────────────────────────────────

export type Locale = 'en' | 'fa'

export interface Profile {
  name: string
  tagline: string
  roles: string[]
  summary: string
  nowFocus: string
}

export interface UiStrings {
  pageTitle: string
  skipToContent: string
  academicNavLabel: string
  languageLabel: string
  switchToFa: string
  switchToEn: string
  navAbout: string
  navSkills: string
  navProjects: string
  navResearch: string
  navExperience: string
  navEducation: string
  about: string
  skills: string
  projects: string
  githubActivity: string
  research: string
  experience: string
  education: string
  languages: string
  updated: string
  private: string
  statusLabel: string
  verified: string
  liveSuffix: string
  fetchedPrefix: string
  versionLabel: string
  modifiedLabel: string
  repositoryLabel: string
  doiLabel: string
  mysqlReports: string
  allReports: string
  contactLabel: string
  dataRefreshed: string
  fromLiveSources: string
  moreOnGithub: string
  scrollHint: string
  statsProjects: string
  statsVerified: string
  statsSkills: string
  allSkills: string
  skillsLead: string
  heroBadge: string
  viewProjects: string
  contactMe: string
  archTitle: string
  personaHeading: string
  personaLead: string
  personaAll: string
  canDoForYou: string
  navPaths: string
  evidence: string
  verifyLabel: string
  situationFactsTitle: string
  evidenceHeading: string
  situationForYou: string
  heroSituation: string
  selectPath: string
  criteriaHeading: string
  criteriaLead: string
  criteriaHint: string
  whyHim: string
  focusNeed: string
  tagEconomics: string
  tagDevelopment: string
  tagDevops: string
  qAbout: string
  qSkills: string
  qProjects: string
  qGithub: string
  qEvidence: string
  qResearch: string
  qExperience: string
  qEducation: string
  qLanguages: string
  backToWorlds: string
  fullResume: string
  mapTitle: string
  mapYou: string
  mapWorld: string
  mapNeed: string
  mapProof: string
  mapInteract: string
  slidePrev: string
  slideNext: string
  slideTo: string
  jumpProof: string
  jumpStart: string
  printResume: string
}

export type PersonaId = 'economics' | 'development' | 'devops'
export type CriterionId = 'economy' | 'it'

export interface NeedProof {
  text: string
  href?: string
}

export interface NeedItem {
  short: string
  need: string
  why: string
  proof: NeedProof[]
  persona: PersonaId
}

export interface Criterion {
  id: CriterionId
  label: string
  cameFor: string
  mailSubject: string
  needs: NeedItem[]
}

export interface EvidenceItem {
  title: string
  description: string
  href?: string
  tags: PersonaId[]
}

export interface SituationFact {
  label: string
  value: string
}

export interface Skill {
  name: string
  detail?: string
}

export interface SkillGroup {
  title: string
  skills: Skill[]
}

export interface LinkEntry {
  label: string
  url: string
}

export interface ProjectHighlight {
  title: string
  url: string
  description: string
  verified: boolean
}

export interface Project {
  title: string
  summary: string
  links?: LinkEntry[]
  highlights?: ProjectHighlight[]
  skills: string[]
}

export interface Experience {
  role: string
  company?: string
  period: string
  description: string
}

export interface Education {
  title: string
  institution: string
  period?: string
  detail?: string
  description?: string
  items?: string[]
}

export interface AcademicProfile {
  label: string
  url: string
}

export interface ResearchPaper {
  title: string
  period: string
  description: string
  repository: string
  doiUrl: string
}

/** The full localized payload every language DTO must provide. */
export interface ResumeContent {
  profile: Profile
  ui: UiStrings
  criteria: Criterion[]
  evidenceItems: EvidenceItem[]
  situationFacts: SituationFact[]
  skillGroups: SkillGroup[]
  projects: Project[]
  experience: Experience[]
  education: Education[]
  languages: string[]
  research: ResearchPaper[]
  academicProfiles: AcademicProfile[]
  contactEmail: string
}

// ─────────────────────────────────────────────────────────────────────────────
// Screen structure — which DTO kinds appear, in which order, with which
// visitor question. The deck renderer walks this registry; language DTOs
// only fill the values (titles/questions/strings live in UiStrings).
// ─────────────────────────────────────────────────────────────────────────────

export interface SectionDto {
  /** DOM id of the section (also its deep-link anchor). */
  id: string
  /** Data kind this section presents (component-map key). */
  kind: string
  /** Displayed chapter number. */
  index: string
  /** UiStrings key holding the visitor's question for this section. */
  questionKey: string
}

export const RESUME_STRUCTURE: SectionDto[] = [
  { id: 'about', kind: 'about', index: '01', questionKey: 'qAbout' },
  { id: 'skills', kind: 'skills', index: '02', questionKey: 'qSkills' },
  { id: 'projects', kind: 'projects', index: '03', questionKey: 'qProjects' },
  { id: 'github-activity', kind: 'github-activity', index: '04', questionKey: 'qGithub' },
  { id: 'evidence', kind: 'evidence', index: '05', questionKey: 'qEvidence' },
  { id: 'research', kind: 'research', index: '06', questionKey: 'qResearch' },
  { id: 'experience', kind: 'experience', index: '07', questionKey: 'qExperience' },
  { id: 'education', kind: 'education', index: '08', questionKey: 'qEducation' },
  { id: 'languages', kind: 'languages', index: '09', questionKey: 'qLanguages' },
]
