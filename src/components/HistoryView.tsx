import { useWorkoutStore } from '../store/workoutStore'

export function HistoryView({
  onOpenDay,
}: {
  onOpenDay: () => void
}) {
  const dates = useWorkoutStore((s) =>
    Object.keys(s.sessions).sort((a, b) => b.localeCompare(a)),
  )
  const setSelectedDate = useWorkoutStore((s) => s.setSelectedDate)
  const completionFor = useWorkoutStore((s) => s.completionFor)

  return (
    <div className="space-y-4 pb-4">
      <p className="text-sm text-slate-500">
        Days you have logged at least once appear here. Tap a row to open that
        day on the Today tab.
      </p>

      {dates.length === 0 ? (
        <p className="rounded-xl border border-slate-800 bg-slate-900/40 p-6 text-center text-sm text-slate-500">
          No saved sessions yet. Log a set on the Today tab to start your
          history.
        </p>
      ) : (
        <ul className="space-y-2">
          {dates.map((d) => {
            const { done, total, pct } = completionFor(d)
            return (
              <li key={d}>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDate(d)
                    onOpenDay()
                  }}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900/50 px-4 py-3 text-left transition-colors active:bg-slate-800/80"
                >
                  <div>
                    <div className="font-medium text-slate-200">
                      {formatDisplayDate(d)}
                    </div>
                    <div className="text-xs text-slate-500">
                      {done} of {total} sets checked
                    </div>
                  </div>
                  <div
                    className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
                      pct >= 100
                        ? 'bg-emerald-600/25 text-emerald-400'
                        : pct >= 50
                          ? 'bg-sky-600/25 text-sky-400'
                          : 'bg-slate-700 text-slate-400'
                    }`}
                  >
                    {pct}%
                  </div>
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

function formatDisplayDate(iso: string): string {
  const [y, m, d] = iso.split('-').map(Number)
  if (!y || !m || !d) return iso
  const date = new Date(y, m - 1, d)
  return date.toLocaleDateString(undefined, {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  })
}
