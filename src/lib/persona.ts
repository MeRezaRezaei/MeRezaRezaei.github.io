import { computed, ref, type ComputedRef, type Ref } from 'vue'
import type { CriterionId, PersonaId } from '../i18n/types'

export type { CriterionId, PersonaId }

const STORAGE_KEY = 'resume-persona'

/** Sections each audience path brings into focus (everything else dims). */
export const PERSONA_HIGHLIGHTS: Record<PersonaId, string[]> = {
  economics: ['about', 'skills', 'projects', 'research'],
  development: ['skills', 'projects', 'github-activity', 'experience'],
  devops: ['skills', 'projects', 'experience'],
}

/** Skills tab to preselect per path (index into skillGroups). */
export const PERSONA_SKILL_TAB: Record<PersonaId, number> = {
  economics: 1,
  development: 0,
  devops: 2,
}

function detectInitialPersona(): PersonaId | null {
  try {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null
    if (saved === 'economics' || saved === 'development' || saved === 'devops') return saved
  } catch {
    // storage unavailable — no path preselected
  }
  return null
}

const activePersona: Ref<PersonaId | null> = ref(detectInitialPersona())

export function setPersona(next: PersonaId | null): void {
  activePersona.value = next
  try {
    if (next) localStorage.setItem(STORAGE_KEY, next)
    else localStorage.removeItem(STORAGE_KEY)
  } catch {
    // In-memory state still switches.
  }
}

export function usePersona(): {
  activePersona: Ref<PersonaId | null>
  activeCriterion: Ref<CriterionId | null>
  isHighlighted: (sectionId: string) => ComputedRef<boolean>
  setPersona: typeof setPersona
  setCriterion: typeof setCriterion
} {
  return {
    activePersona,
    activeCriterion,
    isHighlighted: (sectionId: string) =>
      computed(
        () =>
          activePersona.value !== null &&
          PERSONA_HIGHLIGHTS[activePersona.value].includes(sectionId),
      ),
    setPersona,
    setCriterion,
  }
}

// --- Criteria (Economy vs IT): palette-level switching ---------------------
// Selecting a criterion re-skins every --accent consumer via
// `html[data-criteria]` (see main.css). Persisted like the persona paths.

const CRITERIA_KEY = 'resume-criteria'

function detectInitialCriterion(): CriterionId | null {
  try {
    const saved = typeof localStorage !== 'undefined' ? localStorage.getItem(CRITERIA_KEY) : null
    if (saved === 'economy' || saved === 'it') return saved
  } catch {
    // storage unavailable — no criterion preselected
  }
  return null
}

const activeCriterion: Ref<CriterionId | null> = ref(detectInitialCriterion())

function applyCriterionDataset(): void {
  if (typeof document !== 'undefined') {
    document.documentElement.dataset.criteria = activeCriterion.value ?? ''
  }
}

export function setCriterion(next: CriterionId | null): void {
  activeCriterion.value = next
  applyCriterionDataset()
  try {
    if (next) localStorage.setItem(CRITERIA_KEY, next)
    else localStorage.removeItem(CRITERIA_KEY)
  } catch {
    // In-memory state still switches.
  }
}

applyCriterionDataset()
