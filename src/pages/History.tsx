import { useState } from 'react'
import { Link } from 'react-router'
import { CheckCircle2, ArrowRight } from 'lucide-react'
import { loadReports } from '@/lib/store'

export default function History() {
  const [filter, setFilter] = useState<'all' | 'done' | 'open'>('all')
  const reports = loadReports().filter((r) =>
    filter === 'done' ? r.finalized : filter === 'open' ? !r.finalized : true
  )

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">História spracovaných správ</h1>
          <p className="mt-2 text-[15px] text-[#566078]">
            Všetky analyzované správy s ich finálnymi kódmi.
          </p>
        </div>
        <div className="flex gap-1 rounded-full border border-[#c9cfdd] bg-white p-1" role="tablist" aria-label="Filter stavu">
          {(
            [
              ['all', 'Všetky'],
              ['open', 'Rozpracované'],
              ['done', 'Dokončené'],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              role="tab"
              aria-selected={filter === val}
              onClick={() => setFilter(val)}
              className={`rounded-full px-3.5 py-1.5 text-[13px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf] ${
                filter === val ? 'bg-[#12141f] text-white' : 'text-[#566078] hover:text-[#1c2333]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </header>

      {reports.length === 0 ? (
        <div className="rounded-lg border border-dashed border-[#c9cfdd] bg-white/60 p-10 text-center text-[#566078]">
          {filter === 'all' ? 'Zatiaľ žiadne správy.' : 'V tomto filtri nie sú žiadne správy.'}
        </div>
      ) : (
        <ul className="divide-y divide-[#e4e7ee] rounded-lg border border-[#e4e7ee] bg-white">
          {reports.map((r) => (
            <li key={r.id}>
              <Link
                to={`/vysledok/${r.id}`}
                className="flex items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#f7f8fa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#2dd4bf]"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">{r.text.slice(0, 100)}…</p>
                  <p className="mt-0.5 text-xs text-[#8b93ab]">
                    {new Date(r.createdAt).toLocaleString('sk-SK')} · {r.codes.filter((c) => c.accepted).length}{' '}
                    prijatých kódov
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-3">
                  {r.finalized && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#0f766e]/10 px-2.5 py-1 text-xs font-medium text-[#0f766e]">
                      <CheckCircle2 size={13} aria-hidden /> Dokončené
                    </span>
                  )}
                  <ArrowRight size={16} className="text-[#8b93ab]" aria-hidden />
                </div>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
