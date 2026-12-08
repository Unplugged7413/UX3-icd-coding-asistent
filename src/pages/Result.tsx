import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { Check, Plus, Search, Trash2, TriangleAlert, ArrowLeft } from 'lucide-react'
import { findEntry } from '@/data/catalog'
import { confidenceTone, isRareCode } from '@/lib/model'
import { getReport, upsertReport } from '@/lib/store'
import { catalog } from '@/data/catalog'
import type { AssignedCode } from '@/types'

const toneText: Record<string, string> = {
  good: 'text-[#0f766e]',
  warn: 'text-[#b45309]',
  bad: 'text-[#b42318]',
}

const toneBar: Record<string, string> = {
  good: 'bg-[#0f766e]',
  warn: 'bg-[#d97706]',
  bad: 'bg-[#dc2626]',
}

export default function Result() {
  const { id } = useParams()
  const navigate = useNavigate()
  const report = id ? getReport(id) : undefined
  const [, force] = useState(0)
  const [query, setQuery] = useState('')
  const [pickerOpen, setPickerOpen] = useState(false)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return catalog
    return catalog.filter(
      (e) => e.code.toLowerCase().includes(q) || e.title.toLowerCase().includes(q)
    )
  }, [query])

  if (!report) {
    return (
      <div className="max-w-xl space-y-4">
        <h1 className="text-2xl font-bold">Správa sa nenašla</h1>
        <p className="text-[#566078]">Pravdepodobne bola uložená v inom prehliadači (lokálne dáta).</p>
        <Link
          to="/historia"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0f766e] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf]"
        >
          <ArrowLeft size={15} aria-hidden /> Späť na históriu
        </Link>
      </div>
    )
  }

  function mutate(fn: (codes: AssignedCode[]) => AssignedCode[]) {
    report!.codes = fn(report!.codes)
    upsertReport(report!)
    force((n) => n + 1)
  }

  const accepted = report.codes.filter((c) => c.accepted)

  return (
    <div className="max-w-4xl space-y-8">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Výsledok spracovania</h1>
          <p className="mt-1 text-sm text-[#8b93ab]">
            {new Date(report.createdAt).toLocaleString('sk-SK')} · {report.finalized ? 'dokončené' : 'rozpracované'}
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            report.finalized = true
            upsertReport(report)
            navigate('/historia')
          }}
          disabled={accepted.length === 0}
          className="inline-flex items-center gap-2 rounded-md bg-[#12141f] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#232840] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf] focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Check size={16} aria-hidden /> Uložiť ako dokončené
        </button>
      </header>

      <section aria-labelledby="text-heading" className="rounded-lg border border-[#e4e7ee] bg-white p-5">
        <h2 id="text-heading" className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#566078]">
          Vstupný text
        </h2>
        <p className="whitespace-pre-wrap text-[15px] leading-relaxed">{report.text}</p>
      </section>

      {report.codes.length === 0 ? (
        <section
          role="alert"
          className="rounded-lg border border-[#f0c36d] bg-[#fef8ec] p-6"
          aria-labelledby="empty-heading"
        >
          <div className="flex items-start gap-3">
            <TriangleAlert className="mt-0.5 shrink-0 text-[#b45309]" size={20} aria-hidden />
            <div className="space-y-2">
              <h2 id="empty-heading" className="font-semibold text-[#7a4a06]">
                Model nenašiel žiadne kódy
              </h2>
              <p className="text-sm leading-relaxed text-[#7a4a06]">
                Text je príliš krátky alebo všeobecný (problémový scenár). Kódy môžete priradiť ručne
                vyhľadaním v katalógu ICD. Model vždy nahradí len rutinnú časť práce – neúspech
                inferencie nesmie zablokovať kódéra.
              </p>
              <button
                type="button"
                onClick={() => setPickerOpen(true)}
                className="inline-flex items-center gap-2 rounded-md bg-[#b45309] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#92400e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf] focus-visible:ring-offset-2"
              >
                <Search size={15} aria-hidden /> Vyhľadať kód ručne
              </button>
            </div>
          </div>
        </section>
      ) : (
        <section aria-labelledby="codes-heading">
          <div className="mb-3 flex items-center justify-between">
            <h2 id="codes-heading" className="text-xl font-semibold">
              Navrhnuté kódy
            </h2>
            <button
              type="button"
              onClick={() => setPickerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[#c9cfdd] bg-white px-3 py-2 text-sm transition-colors hover:border-[#0f766e] hover:text-[#0f766e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf]"
            >
              <Plus size={15} aria-hidden /> Pridať kód ručne
            </button>
          </div>

          <ul className="space-y-3">
            {report.codes.map((c, i) => {
              const entry = findEntry(c.code)
              const tone = confidenceTone(c.confidence)
              const rare = isRareCode(c.code)
              return (
                <li
                  key={`${c.code}-${i}`}
                  className={`rounded-lg border bg-white p-4 transition-opacity ${
                    c.accepted ? 'border-[#e4e7ee]' : 'border-[#e4e7ee] opacity-50'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <code className="rounded bg-[#12141f] px-2 py-0.5 font-mono text-sm text-[#2dd4bf]">
                          {c.code}
                        </code>
                        <span className="font-medium">{entry?.title ?? 'Kód mimo katalógu prototypu'}</span>
                        {rare && (
                          <span className="rounded-full bg-[#f4e8ff] px-2 py-0.5 text-xs font-medium text-[#6b21a8]">
                            zriedkavá diagnóza
                          </span>
                        )}
                        <span className="rounded-full bg-[#eef1f7] px-2 py-0.5 text-xs text-[#566078]">
                          {c.source === 'model' ? 'model' : 'manuálne'}
                        </span>
                      </div>
                      {c.source === 'model' && (
                        <div className="mt-2 flex items-center gap-2">
                          <div
                            className="h-1.5 w-40 rounded-full bg-[#e4e7ee]"
                            role="img"
                            aria-label={`Istota modelu ${Math.round(c.confidence * 100)} percent`}
                          >
                            <div
                              className={`h-1.5 rounded-full ${toneBar[tone]}`}
                              style={{ width: `${c.confidence * 100}%` }}
                            />
                          </div>
                          <span className={`font-mono text-xs tabular-nums ${toneText[tone]}`}>
                            {Math.round(c.confidence * 100)} %
                          </span>
                          {c.confidence < 0.6 && (
                            <span className="text-xs text-[#b42318]">overiť manuálne</span>
                          )}
                        </div>
                      )}
                    </div>
                    <div className="flex shrink-0 gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          mutate((codes) => codes.map((x, j) => (j === i ? { ...x, accepted: !x.accepted } : x)))
                        }
                        className="rounded-md border border-[#c9cfdd] px-3 py-1.5 text-xs font-medium transition-colors hover:border-[#0f766e] hover:text-[#0f766e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf]"
                      >
                        {c.accepted ? 'Vyradiť' : 'Obnoviť'}
                      </button>
                      <button
                        type="button"
                        onClick={() => mutate((codes) => codes.filter((_, j) => j !== i))}
                        className="rounded-md p-1.5 text-[#8b93ab] transition-colors hover:text-[#b42318] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf]"
                        aria-label={`Odstrániť kód ${c.code}`}
                      >
                        <Trash2 size={16} aria-hidden />
                      </button>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      )}

      {pickerOpen && (
        <div
          className="fixed inset-0 z-30 flex items-end justify-center bg-black/40 p-0 md:items-center md:p-6"
          onClick={() => setPickerOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Vyhľadanie kódu ICD"
            className="flex max-h-[85dvh] w-full max-w-lg flex-col rounded-t-xl bg-white p-5 md:rounded-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-semibold">Vyhľadať kód ICD</h3>
            <div className="relative mt-3">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#8b93ab]" aria-hidden />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Kód alebo názov diagnózy…"
                className="w-full rounded-md border border-[#c9cfdd] py-2.5 pl-9 pr-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0f766e]"
              />
            </div>
            <ul className="mt-3 flex-1 divide-y divide-[#e4e7ee] overflow-y-auto">
              {results.slice(0, 12).map((e) => (
                <li key={e.code} className="flex items-center justify-between gap-3 py-2.5">
                  <div className="min-w-0">
                    <code className="font-mono text-sm">{e.code}</code>
                    <p className="truncate text-sm text-[#566078]">{e.title}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      mutate((codes) => [
                        ...codes,
                        { code: e.code, confidence: 1, source: 'manual', accepted: true },
                      ])
                      setPickerOpen(false)
                      setQuery('')
                    }}
                    className="shrink-0 rounded-md border border-[#0f766e] px-3 py-1.5 text-xs font-medium text-[#0f766e] transition-colors hover:bg-[#0f766e] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf]"
                  >
                    Pridať
                  </button>
                </li>
              ))}
              {results.length === 0 && (
                <li className="py-6 text-center text-sm text-[#8b93ab]">Žiadna zhoda v katalógu.</li>
              )}
            </ul>
            <button
              type="button"
              onClick={() => setPickerOpen(false)}
              className="mt-3 rounded-md border border-[#c9cfdd] px-4 py-2 text-sm transition-colors hover:bg-[#f7f8fa] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2dd4bf]"
            >
              Zavrieť
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
