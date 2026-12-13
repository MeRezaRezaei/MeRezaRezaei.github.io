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
