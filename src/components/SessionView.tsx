import { useMemo } from 'react'
import { PROGRAM } from '../data/program'
import {
  completionPercent,
  normalizeSession,
  todayISO,
  useWorkoutStore,
  type SessionLog,
} from '../store/workoutStore'

function ProgressRing({ pct }: { pct: number }) {
  const r = 18
  const c = 2 * Math.PI * r
  const offset = c - (pct / 100) * c
  return (
    <svg width="48" height="48" viewBox="0 0 48 48" className="shrink-0">
      <circle
        cx="24"
        cy="24"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        className="text-slate-800"
      />
      <circle
        cx="24"
        cy="24"
        r={r}
        fill="none"
        stroke="currentColor"
        strokeWidth="4"
        strokeDasharray={c}
        strokeDashoffset={offset}
        strokeLinecap="round"
        transform="rotate(-90 24 24)"
        className="text-sky-500 transition-[stroke-dashoffset] duration-300"
      />
      <text
        x="24"
        y="28"
        textAnchor="middle"
        className="fill-slate-200 text-[11px] font-semibold"
      >
        {pct}
      </text>
    </svg>
  )
}

export function SessionView() {
  const selectedDate = useWorkoutStore((s) => s.selectedDate)
  const setSelectedDate = useWorkoutStore((s) => s.setSelectedDate)
  const rawSession = useWorkoutStore((s) => s.sessions[s.selectedDate])
  const session = useMemo(
    () => normalizeSession(rawSession),
    [rawSession],
  )
  const { pct, done, total } = useMemo(
    () => completionPercent(session),
    [session],
  )
  const setSet = useWorkoutStore((s) => s.setSet)
  const setFinisher = useWorkoutStore((s) => s.setFinisher)
  const setWeekly = useWorkoutStore((s) => s.setWeekly)
  const setNotes = useWorkoutStore((s) => s.setNotes)
  const clearSession = useWorkoutStore((s) => s.clearSession)
  const updateSession = useWorkoutStore((s) => s.updateSession)

  const jumpToday = () => setSelectedDate(todayISO())

  const onReset = () => {
    if (
      typeof window !== 'undefined' &&
      !window.confirm('Clear all logged data for this date?')
    ) {
      return
    }
    clearSession(selectedDate)
  }

  const patchFinisher = (
    patch: Partial<
      Pick<SessionLog, 'finisherGauntlet' | 'finisherBurnout' | 'squatTime'>
    >,
  ) => setFinisher(selectedDate, patch)

  const patchWeekly = (
    patch: Partial<
      Pick<
        SessionLog,
        | 'weeklyDate'
        | 'weeklyWeight'
        | 'weeklyPullups'
        | 'weeklyMaxPushups'
      >
    >,
  ) => setWeekly(selectedDate, patch)

  return (
    <div className="space-y-4 pb-4">
      <section className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
        <div className="flex items-center gap-4">
          <ProgressRing pct={pct} />
          <div className="min-w-0 flex-1">
            <label className="block text-xs font-medium uppercase tracking-wide text-slate-500">
              Workout day
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-base text-slate-100"
            />
            <p className="mt-1 text-xs text-slate-500">
              Sets logged: {done}/{total}
            </p>
          </div>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={jumpToday}
            className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300"
          >
            Jump to today
          </button>
          <button
            type="button"
            onClick={() =>
              updateSession(selectedDate, (prev) => {
                const exercises = { ...prev.exercises }
                for (const phase of PROGRAM) {
                  for (const ex of phase.exercises) {
                    exercises[ex.id] = exercises[ex.id].map((s) => ({
                      ...s,
                      done: true,
                    }))
                  }
                }
                return { ...prev, exercises }
              })
            }
            className="rounded-lg bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-300"
          >
            Mark all sets done
          </button>
          <button
            type="button"
            onClick={onReset}
            className="rounded-lg border border-red-900/60 bg-red-950/30 px-3 py-1.5 text-xs font-medium text-red-300"
          >
            Reset day
          </button>
        </div>
      </section>

      <p className="rounded-xl border-l-4 border-sky-600 bg-slate-900/40 px-3 py-2 text-xs leading-relaxed text-slate-400">
        <span className="font-medium text-slate-300">6′4″ focus:</span> full ROM,
        deep stretch, protect your back, stay hydrated on the balcony.
      </p>

      {PROGRAM.map((phase) => (
        <details
          key={phase.id}
          open
          className="group rounded-2xl border border-slate-800 bg-slate-900/30"
        >
          <summary className="cursor-pointer list-none px-4 py-3 font-semibold text-sky-300/90 [&::-webkit-details-marker]:hidden">
            <span className="mr-2 text-slate-500 group-open:rotate-90">▸</span>
            {phase.title}
          </summary>
          <div className="space-y-3 border-t border-slate-800/80 px-3 pb-4 pt-2">
            {phase.exercises.map((ex) => {
              const sets = session.exercises[ex.id] ?? []
              return (
                <article
                  key={ex.id}
                  className="rounded-xl border border-slate-800/90 bg-slate-950/50 p-3"
                >
                  <div className="mb-2">
                    <h3 className="font-semibold text-slate-100">{ex.name}</h3>
                    <p className="text-xs text-slate-500">{ex.equipment}</p>
                    <p className="mt-0.5 text-xs font-medium text-sky-400/80">
                      {ex.prescription}
                    </p>
                    <p className="mt-1 text-[11px] leading-snug text-slate-500">
                      {ex.tip}
                    </p>
                  </div>
                  <div className="grid grid-cols-4 gap-2">
                    {sets.map((set, idx) => (
                      <div
                        key={idx}
                        className="flex flex-col items-center gap-1 rounded-lg border border-slate-800 bg-slate-900/80 p-2"
                      >
                        <span className="text-[10px] font-medium text-slate-500">
                          S{idx + 1}
                        </span>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={set.done}
                          onClick={() =>
                            setSet(selectedDate, ex.id, idx, {
                              done: !set.done,
                            })
                          }
                          className={`flex h-9 w-full items-center justify-center rounded-md text-xs font-semibold transition-colors ${
                            set.done
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-800 text-slate-400'
                          }`}
                        >
                          {set.done ? '✓' : '·'}
                        </button>
                        <input
                          type="text"
                          inputMode="text"
                          enterKeyHint="done"
                          placeholder={ex.repsPlaceholder ?? '#'}
                          value={set.reps}
                          onChange={(e) =>
                            setSet(selectedDate, ex.id, idx, {
                              reps: e.target.value,
                            })
                          }
                          className="w-full rounded border border-slate-700 bg-slate-950 px-1 py-1 text-center text-xs text-slate-200"
                        />
                      </div>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </details>
      ))}

      <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
          “Ripped” finisher (optional)
        </h2>
        <label className="mt-3 flex cursor-pointer items-start gap-3 rounded-lg border border-slate-800 bg-slate-950/50 p-3">
          <input
            type="checkbox"
            checked={session.finisherGauntlet}
            onChange={(e) =>
              patchFinisher({ finisherGauntlet: e.target.checked })
            }
            className="mt-1 size-4 rounded border-slate-600"
          />
          <span className="text-sm text-slate-300">
            <strong className="text-slate-200">Push-up gauntlet:</strong> banded
            push-ups → bodyweight → 30 shorties.
          </span>
        </label>
        <label className="mt-2 flex cursor-pointer items-start gap-3 rounded-lg border border-slate-800 bg-slate-950/50 p-3">
          <input
            type="checkbox"
            checked={session.finisherBurnout}
            onChange={(e) =>
              patchFinisher({ finisherBurnout: e.target.checked })
            }
            className="mt-1 size-4 rounded border-slate-600"
          />
          <span className="text-sm text-slate-300">
            <strong className="text-slate-200">Burnout:</strong> 100 squats for
            time.
          </span>
        </label>
        <div className="mt-2 flex items-center gap-2 px-1">
          <label className="text-xs text-slate-500">Squat time</label>
          <input
            type="text"
            placeholder="e.g. 4:32"
            value={session.squatTime}
            onChange={(e) => patchFinisher({ squatTime: e.target.value })}
            className="flex-1 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
          />
        </div>
      </section>

      <section className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/20 p-4">
        <h2 className="text-sm font-semibold uppercase tracking-wide text-slate-400">
          Weekly progress snapshot
        </h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          <Field
            label="Date"
            value={session.weeklyDate}
            onChange={(v) => patchWeekly({ weeklyDate: v })}
          />
          <Field
            label="Weight"
            value={session.weeklyWeight}
            onChange={(v) => patchWeekly({ weeklyWeight: v })}
          />
          <Field
            label="Pull-ups (best / total)"
            value={session.weeklyPullups}
            onChange={(v) => patchWeekly({ weeklyPullups: v })}
          />
          <Field
            label="Max push-up set"
            value={session.weeklyMaxPushups}
            onChange={(v) => patchWeekly({ weeklyMaxPushups: v })}
          />
        </div>
      </section>

      <section>
        <label className="text-xs font-medium uppercase tracking-wide text-slate-500">
          Session notes
        </label>
        <textarea
          value={session.notes}
          onChange={(e) => setNotes(selectedDate, e.target.value)}
          rows={3}
          placeholder="How it felt, grip used, tweaks…"
          className="mt-1 w-full resize-y rounded-xl border border-slate-800 bg-slate-950 px-3 py-2 text-sm text-slate-200 placeholder:text-slate-600"
        />
      </section>
    </div>
  )
}

function Field({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (v: string) => void
}) {
  return (
    <label className="block">
      <span className="text-xs text-slate-500">{label}</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm"
      />
    </label>
  )
}
