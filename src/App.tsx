import { useState } from 'react'
import { SessionView } from './components/SessionView'
import { HistoryView } from './components/HistoryView'

type Tab = 'workout' | 'history'

export default function App() {
  const [tab, setTab] = useState<Tab>('workout')

  return (
    <div className="flex min-h-dvh flex-col pb-[calc(4.5rem+env(safe-area-inset-bottom,0px))]">
      <header className="sticky top-0 z-10 border-b border-slate-800/80 bg-slate-950/90 px-4 pb-3 pt-[max(0.75rem,env(safe-area-inset-top))] backdrop-blur-md">
        <div className="mx-auto flex max-w-lg items-center justify-between gap-2">
          <div>
            <h1 className="text-lg font-semibold tracking-tight text-sky-400">
              Balcony Beast
            </h1>
            <p className="text-xs text-slate-500">Paul Gipson · Hypertrophy</p>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-900/80 px-2 py-1 text-[10px] leading-tight text-slate-400">
            <div>2s down · 1s pause</div>
            <div className="text-sky-400/90">Explosive up</div>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-lg flex-1 px-3 pt-3">
        {tab === 'workout' ? <SessionView /> : <HistoryView onOpenDay={() => setTab('workout')} />}
      </main>

      <nav
        className="fixed bottom-0 left-0 right-0 z-10 border-t border-slate-800 bg-slate-950/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2 backdrop-blur-md"
        aria-label="Main"
      >
        <div className="mx-auto flex max-w-lg gap-2">
          <button
            type="button"
            onClick={() => setTab('workout')}
            className={`flex-1 rounded-xl py-3 text-sm font-medium transition-colors ${
              tab === 'workout'
                ? 'bg-sky-600 text-white'
                : 'bg-slate-800/80 text-slate-400'
            }`}
          >
            Today
          </button>
          <button
            type="button"
            onClick={() => setTab('history')}
            className={`flex-1 rounded-xl py-3 text-sm font-medium transition-colors ${
              tab === 'history'
                ? 'bg-sky-600 text-white'
                : 'bg-slate-800/80 text-slate-400'
            }`}
          >
            History
          </button>
        </div>
      </nav>
    </div>
  )
}
