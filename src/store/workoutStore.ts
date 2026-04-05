import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'
import { ALL_EXERCISE_IDS, PROGRAM } from '../data/program'

export type SetEntry = { done: boolean; reps: string }

export type SessionLog = {
  exercises: Record<string, SetEntry[]>
  finisherGauntlet: boolean
  finisherBurnout: boolean
  squatTime: string
  weeklyDate: string
  weeklyWeight: string
  weeklyPullups: string
  weeklyMaxPushups: string
  notes: string
}

function defaultSetsForExercise(setCount: number): SetEntry[] {
  return Array.from({ length: setCount }, () => ({ done: false, reps: '' }))
}

export function emptySession(): SessionLog {
  const exercises: Record<string, SetEntry[]> = {}
  for (const phase of PROGRAM) {
    for (const ex of phase.exercises) {
      exercises[ex.id] = defaultSetsForExercise(ex.setCount)
    }
  }
  return {
    exercises,
    finisherGauntlet: false,
    finisherBurnout: false,
    squatTime: '',
    weeklyDate: '',
    weeklyWeight: '',
    weeklyPullups: '',
    weeklyMaxPushups: '',
    notes: '',
  }
}

export function normalizeSession(raw: SessionLog | undefined): SessionLog {
  const base = emptySession()
  if (!raw) return base
  const exercises = { ...base.exercises }
  for (const id of ALL_EXERCISE_IDS) {
    const saved = raw.exercises?.[id]
    const expected = exercises[id].length
    if (saved && saved.length === expected) {
      exercises[id] = saved.map((s) => ({
        done: Boolean(s?.done),
        reps: typeof s?.reps === 'string' ? s.reps : '',
      }))
    }
  }
  return {
    ...base,
    ...raw,
    exercises,
  }
}

export function todayISO(): string {
  const d = new Date()
  const y = d.getFullYear()
  const m = String(d.getMonth() + 1).padStart(2, '0')
  const day = String(d.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function sessionCompletion(session: SessionLog): {
  done: number
  total: number
} {
  let done = 0
  let total = 0
  for (const phase of PROGRAM) {
    for (const ex of phase.exercises) {
      const sets = session.exercises[ex.id] ?? []
      for (const s of sets) {
        total += 1
        if (s.done) done += 1
      }
    }
  }
  return { done, total }
}

export function completionPercent(session: SessionLog): {
  done: number
  total: number
  pct: number
} {
  const { done, total } = sessionCompletion(session)
  const pct = total === 0 ? 0 : Math.round((done / total) * 100)
  return { done, total, pct }
}

type WorkoutState = {
  sessions: Record<string, SessionLog>
  selectedDate: string
  setSelectedDate: (d: string) => void
  getSession: (date: string) => SessionLog
  updateSession: (date: string, updater: (prev: SessionLog) => SessionLog) => void
  setSet: (
    date: string,
    exerciseId: string,
    setIndex: number,
    patch: Partial<SetEntry>,
  ) => void
  setFinisher: (
    date: string,
    patch: Partial<
      Pick<SessionLog, 'finisherGauntlet' | 'finisherBurnout' | 'squatTime'>
    >,
  ) => void
  setWeekly: (
    date: string,
    patch: Partial<
      Pick<
        SessionLog,
        | 'weeklyDate'
        | 'weeklyWeight'
        | 'weeklyPullups'
        | 'weeklyMaxPushups'
      >
    >,
  ) => void
  setNotes: (date: string, notes: string) => void
  clearSession: (date: string) => void
  completionFor: (date: string) => { done: number; total: number; pct: number }
}

export const useWorkoutStore = create<WorkoutState>()(
  persist(
    (set, get) => ({
      sessions: {},
      selectedDate: todayISO(),

      setSelectedDate: (d) => set({ selectedDate: d }),

      getSession: (date) => {
        const raw = get().sessions[date]
        return normalizeSession(raw)
      },

      updateSession: (date, updater) => {
        set((state) => {
          const prev = normalizeSession(state.sessions[date])
          const next = updater(prev)
          return {
            sessions: { ...state.sessions, [date]: normalizeSession(next) },
          }
        })
      },

      setSet: (date, exerciseId, setIndex, patch) => {
        get().updateSession(date, (prev) => {
          const sets = [...(prev.exercises[exerciseId] ?? [])]
          if (!sets[setIndex]) return prev
          sets[setIndex] = { ...sets[setIndex], ...patch }
          return {
            ...prev,
            exercises: { ...prev.exercises, [exerciseId]: sets },
          }
        })
      },

      setFinisher: (date, patch) => {
        get().updateSession(date, (prev) => ({ ...prev, ...patch }))
      },

      setWeekly: (date, patch) => {
        get().updateSession(date, (prev) => ({ ...prev, ...patch }))
      },

      setNotes: (date, notes) => {
        get().updateSession(date, (prev) => ({ ...prev, notes }))
      },

      clearSession: (date) => {
        set((state) => {
          const next = { ...state.sessions }
          delete next[date]
          return { sessions: next }
        })
      },

      completionFor: (date) => {
        const s = get().getSession(date)
        return completionPercent(s)
      },
    }),
    {
      name: 'balcony-beast-workout',
      storage: createJSONStorage(() => localStorage),
      partialize: (s) => ({ sessions: s.sessions, selectedDate: s.selectedDate }),
    },
  ),
)
