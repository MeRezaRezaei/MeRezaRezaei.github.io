import { computed, ref, type ComputedRef, type Ref } from 'vue'
import type { PersonaId } from '../i18n/types'

export type { PersonaId }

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
  isHighlighted: (sectionId: string) => ComputedRef<boolean>
  setPersona: typeof setPersona
} {
  return {
    activePersona,
    isHighlighted: (sectionId: string) =>
      computed(
        () =>
          activePersona.value !== null &&
          PERSONA_HIGHLIGHTS[activePersona.value].includes(sectionId),
      ),
    setPersona,
  }
}
